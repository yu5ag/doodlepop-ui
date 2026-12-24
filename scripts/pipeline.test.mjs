import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { test } from 'node:test'
import { pipeline } from './pipeline.mjs'
import { publish } from './publish.mjs'

const repo = 'owner/ui'
const version = '0.2.0'
const branch = (ref, sha) => ({ ref, sha, repo: { full_name: repo } })
const versionPR = {
  number: 11, created_at: '2026-01-01', user: { login: 'github-actions[bot]' }, merged_at: 'today', merge_commit_sha: 'checked',
  head: branch('changeset-release/rc', 'versioned'), base: branch('rc', 'original'),
}
const releasePR = {
  number: 12, created_at: '2026-01-02', state: 'open', head: branch('rc', 'checked'), base: branch('main', 'previous'),
  mergeable_state: 'clean',
}
const mergedPR = { ...releasePR, state: 'closed', merged_at: 'today', merge_commit_sha: 'released' }

function fixture({ sha = 'checked', rc = 'checked', merged = versionPR, open, current = releasePR,
  tree = 'same', checks = ['success'], promotion = mergedPR, runs = [] } = {}) {
  const writes = []
  function api(path, method, body) {
    if (method) writes.push([path, method, body])
    if (path === 'git/ref/heads/rc') return { object: { sha: rc } }
    if (path === 'git/ref/heads/main') return { object: { sha: sha === 'released' ? sha : 'previous' } }
    if (path.startsWith('git/commits/')) {
      return { tree: { sha: path.endsWith('/versioned') ? tree : 'same' } }
    }
    if (path.startsWith('pulls?')) {
      const query = new URLSearchParams(path.split('?')[1])
      if (query.get('state') === 'open') return open ? [open] : []
      return [merged, promotion].filter(Boolean)
    }
    if (path === 'pulls') return releasePR
    if (path === 'pulls/11') return { ...merged, state: 'open' }
    if (path === 'pulls/12') return current
    if (path.startsWith('actions/workflows/check.yml/runs?')) {
      const pr = path.endsWith('=versioned') ? versionPR : releasePR
      const run = {
        id: 55, head_repository: pr.head.repo, head_branch: pr.head.ref, head_sha: pr.head.sha,
        created_at: '2026-01-03', pull_requests: pr === releasePR ? [] : [{ number: pr.number }],
        conclusion: checks.shift(), status: 'completed',
      }
      return { workflow_runs: [
        { ...run, id: 52, created_at: '2025-01-01' }, { ...run, id: 53, pull_requests: [{ number: 9 }] },
        { ...run, id: 54, head_repository: { full_name: 'fork/ui' } }, run,
      ] }
    }
    if (path === 'actions/runs?per_page=100&head_sha=' + sha) return { workflow_runs: runs }
    if (path === 'actions/runs/55/approve' || path.endsWith('/dispatches')) return
    if (path === 'pulls/12/merge') return { merged: true, sha: 'released' }
    assert.fail('Unexpected request ' + path)
  }
  return { flow: pipeline({ repo, sha, runId: '70', api, sleep: async () => {} }), writes }
}

test('only ordinary changes at the tip of rc need another version PR', async () => {
  assert.equal(fixture().flow.needsVersion(), false)
  assert.equal(fixture({ rc: 'newer' }).flow.needsVersion(), false)
  for (const merged of [
    null, { ...versionPR, merged_at: null }, { ...versionPR, user: { login: 'user' } },
    { ...versionPR, head: { ...versionPR.head, repo: { full_name: 'fork/ui' } } },
    { ...versionPR, merge_commit_sha: 'another' },
  ]) {
    const { flow, writes } = fixture({ merged })
    assert(flow.needsVersion())
    await flow.promote(() => assert.fail('Unexpected promotion'))
    assert.deepEqual(writes, [])
  }
  const stale = fixture({ tree: 'stale' })
  assert(stale.flow.needsVersion())
  await stale.flow.promote(() => assert.fail('A stale version must be refreshed'))
})

test('approval is restricted to the exact bot PR, branch, repository and run', async () => {
  const body = 'This PR was opened by the [Changesets release] action.\n\n# Releases\n\nNew controls.'
  const { flow, writes } = fixture({ merged: { ...versionPR, body }, checks: ['action_required'] })
  await flow.approve(11)
  assert.equal(writes[0][1], 'PATCH')
  assert.match(writes[0][2].body, /^Merging this PR .*\n\n# Releases\n\nNew controls\.$/)
  assert.deepEqual(writes[1], ['actions/runs/55/approve', 'POST', undefined])
  const other = fixture({ merged: { ...versionPR, user: { login: 'user' } } })
  await assert.rejects(other.flow.approve(11))
  assert.equal(other.writes.length, 0)
})

test('green promotion merges the checked SHA and dispatches its exact merge commit', async () => {
  const { flow, writes } = fixture({ checks: ['action_required', 'success'] })
  await flow.promote(() => version)
  assert.deepEqual(writes.map(([path]) => path), [
    'pulls', 'actions/runs/55/approve', 'pulls/12/merge', 'actions/workflows/release.yml/dispatches',
  ])
  assert.equal(writes[0][2].base, 'main')
  assert.equal(writes[0][2].head, 'rc')
  assert.deepEqual(writes[2][2], { sha: 'checked', merge_method: 'merge' })
  assert.deepEqual(writes[3][2], { ref: 'main', inputs: { expected_sha: 'released' } })
})

test('promotion ignores only its own pending check', async () => {
  const current = { ...releasePR, mergeable_state: 'unstable' }
  const own = { id: 70, status: 'in_progress', conclusion: null }
  const passed = { id: 71, status: 'completed', conclusion: 'success' }
  const { flow, writes } = fixture({ open: releasePR, current, runs: [own, passed] })
  await flow.promote(() => version)
  assert.deepEqual(writes.map(([path]) => path), ['pulls/12/merge', 'actions/workflows/release.yml/dispatches'])
  for (const runs of [
    [], [passed], [own, { ...passed, conclusion: 'failure' }], [own, { ...passed, status: 'in_progress', conclusion: null }],
  ]) {
    const blocked = fixture({ open: releasePR, current, runs })
    await assert.rejects(blocked.flow.promote(() => version))
    assert.deepEqual(blocked.writes, [])
  }
})

test('an existing release PR cannot merge a changed branch, conflicts or a failing check', async () => {
  for (const options of [
    { current: { ...releasePR, head: branch('rc', 'newer') } },
    { current: { ...releasePR, base: branch('main', 'newer') } },
    { current: { ...releasePR, mergeable: false, mergeable_state: 'dirty' } },
    { current: { ...releasePR, mergeable_state: 'blocked' } },
    { checks: ['failure'] },
  ]) {
    const { flow, writes } = fixture({ open: releasePR, ...options })
    await assert.rejects(flow.promote(() => version))
    assert.deepEqual(writes, [])
  }
})

test('only a matching pair of merged PRs can publish from main', () => {
  const { flow } = fixture({ sha: 'released' })
  assert.equal(flow.release('released', head => head), 'checked')
  assert.throws(() => flow.release('mismatch', () => version))
  assert.throws(() => fixture({ sha: 'released', merged: null }).flow.release('released', () => version))
  assert.equal(fixture({ sha: 'direct' }).flow.release('', () => version), undefined)
})

const tag = 'v' + version
const integrity = 'sha512-' + createHash('sha512').update('content').digest('base64')
const published = { dist: { integrity } }
const inputs = {
  version, sha: 'released', read: () => Buffer.from('content'),
  github: path => path === 'commits/main' ? { sha: 'released' } : undefined,
}

test('a retry publishes only missing npm packages and includes all three assets', async () => {
  const commands = []
  await publish({ ...inputs, run: (...args) => commands.push(args),
    npm: path => path.includes('react') ? published : undefined })
  assert.deepEqual(commands.map(([command]) => command), ['npm', 'gh'])
  assert.equal(commands[0][1][1], './release-files/doodlepop-ui-mcp-0.2.0.tgz')
  assert.deepEqual(commands[1][1].slice(-3), ['./release-files/doodlepop-ui-react-0.2.0.tgz',
    './release-files/doodlepop-ui-mcp-0.2.0.tgz', './release-files/doodlepop-ui-site-0.2.0.tar.gz'])
})

test('publication stops on conflicting versions, stale commits or tag collisions', async () => {
  const commands = []
  for (const options of [
    { npm: path => path.includes('mcp') ? { dist: { integrity: 'other' } } : undefined },
    { github: () => ({ sha: 'newer' }) },
    { github: path => inputs.github(path) ?? { object: { sha: 'other' } } },
  ]) {
    await assert.rejects(publish({ ...inputs, run: (...args) => commands.push(args), ...options }))
  }
  assert.equal(commands.length, 0)
})

test('a complete release is idempotent', async () => {
  const assets = ['react-0.2.0.tgz', 'mcp-0.2.0.tgz', 'site-0.2.0.tar.gz']
    .map(name => ({ name: 'doodlepop-ui-' + name }))
  await publish({ ...inputs, run: () => assert.fail('Unexpected write'), npm: () => published,
    github: path => path === 'releases/tags/' + tag ? { assets } :
      inputs.github(path) ?? { object: { sha: 'released' } } })
})

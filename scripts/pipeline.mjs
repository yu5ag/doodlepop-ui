import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { appendFileSync, readFileSync, readdirSync } from 'node:fs'
import { setTimeout as wait } from 'node:timers/promises'
import { fileURLToPath } from 'node:url'
import { publicURL } from './release-url.mjs'

const versionBranch = 'changeset-release/rc'
const bot = 'github-actions[bot]'
const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim()

function github(path, method = 'GET', body) {
  const args = ['api', 'repos/' + process.env.GITHUB_REPOSITORY + '/' + path, '--method', method]
  if (body) args.push('--input', '-')
  const result = execFileSync('gh', args, { input: JSON.stringify(body), encoding: 'utf8', timeout: 30000 })
  return result.trim() ? JSON.parse(result) : undefined
}

export function releaseVersion(base) {
  const manifest = path => JSON.parse(readFileSync(path, 'utf8'))
  const version = manifest('package.json').version
  const previous = JSON.parse(git('show', base + ':package.json')).version
  assert.match(version, /^\d+\.\d+\.\d+$/)
  assert(version.localeCompare(previous, 'en', { numeric: true }) > 0, 'Expected a new release version')
  for (const name of ['react', 'mcp']) {
    const pkg = manifest('packages/' + name + '/package.json')
    assert.equal(pkg.name, '@doodlepop-ui/' + name)
    assert.equal(pkg.version, version)
  }
  const notes = readdirSync('.changeset').filter(name => name.endsWith('.md') && name !== 'README.md')
  assert.deepEqual(notes, [], 'Unversioned changesets remain')
  return version
}

export function pipeline({ repo, sha, runId, api = github, sleep = wait }) {
  const owner = repo.split('/')[0]
  const tip = branch => api('git/ref/heads/' + branch).object.sha
  const matches = (pr, head, base) =>
    pr.head.repo?.full_name === repo && pr.head.ref === head && pr.base.ref === base
  const pulls = (state, head, base) => {
    const query = new URLSearchParams({ state, head: owner + ':' + head, base, sort: 'updated', direction: 'desc', per_page: 100 })
    return api('pulls?' + query).filter(pr => matches(pr, head, base))
  }
  const merged = (head, base, commit) => pulls('closed', head, base)
    .find(pr => pr.merged_at && pr.merge_commit_sha === commit)
  function versionPR(commit) {
    const pr = merged(versionBranch, 'rc', commit)
    if (pr?.user.login !== bot) return false
    // A stale version PR can merge cleanly after unrelated changes have landed on rc.
    const tree = ref => api('git/commits/' + ref).tree.sha
    return tree(pr.head.sha) === tree(commit)
  }
  const needsVersion = () => tip('rc') === sha && !versionPR(sha)

  async function checks(pr, waitForSuccess) {
    const path = 'actions/workflows/check.yml/runs?event=pull_request&head_sha=' + pr.head.sha
    const approved = new Set()
    for (let attempt = 0; attempt < (waitForSuccess ? 150 : 12); attempt++) {
      const run = api(path).workflow_runs.find(run =>
        run.head_repository?.full_name === repo && run.head_branch === pr.head.ref &&
        run.head_sha === pr.head.sha && run.created_at >= pr.created_at &&
        // GitHub can omit PR associations, even for a same-repository pull_request run.
        (!run.pull_requests?.length || run.pull_requests.some(item => item.number === pr.number)))
      if (run?.conclusion === 'action_required') {
        if (!approved.has(run.id)) {
          api('actions/runs/' + run.id + '/approve', 'POST')
          approved.add(run.id)
        }
        if (!waitForSuccess) return
      } else if (run) {
        if (!waitForSuccess || run.conclusion === 'success') return
        if (run.status === 'completed') throw new Error('PR checks ended with ' + run.conclusion)
      }
      await sleep(10000)
    }
    throw new Error('Check Library checks on PR #' + pr.number + ' and retry')
  }

  async function approve(number) {
    const pr = api('pulls/' + number)
    assert(pr.state === 'open' && pr.user.login === bot && matches(pr, versionBranch, 'rc'))
    // The Changesets default header suggests publishing by hand when no publish-script is set.
    if (pr.body?.startsWith('This PR was opened by the [Changesets release]')) {
      const summary = 'Merging this PR starts the release. After checks pass, Actions promotes rc to main, publishes React and MCP to npm and creates the GitHub release.'
      api('pulls/' + number, 'PATCH', { body: pr.body.replace(/^[^\n]+/, summary) })
    }
    await checks(pr, false)
  }

  // The running promotion is itself a pending check on this commit, so GitHub reports "unstable" until it ends.
  function onlyPromotionPending() {
    const runs = api('actions/runs?per_page=100&head_sha=' + sha).workflow_runs
    const others = runs.filter(run => String(run.id) !== String(runId))
    return others.length < runs.length &&
      others.every(run => run.status === 'completed' && ['success', 'skipped', 'neutral'].includes(run.conclusion))
  }

  async function promote(validate) {
    if (tip('rc') !== sha || !versionPR(sha)) return
    const main = tip('main')
    const version = validate(main)
    const pr = pulls('open', 'rc', 'main')[0] ?? api('pulls', 'POST', {
      head: 'rc', base: 'main', title: 'chore: release v' + version,
      body: 'Release Doodlepop UI v' + version + ' from ' + sha + '. Merge with a merge commit after checks pass.',
    })
    assert.equal(pr.base.sha, main, 'main changed before promotion')
    assert.equal(pr.head.sha, sha, 'rc changed before promotion')
    await checks(pr, true)
    for (let attempt = 0; attempt < 30; attempt++) {
      const current = api('pulls/' + pr.number)
      assert(current.state === 'open' && matches(current, 'rc', 'main'))
      assert.equal(current.head.sha, sha, 'rc changed during promotion')
      assert.equal(current.base.sha, pr.base.sha, 'main changed during promotion')
      const ready = current.mergeable_state === 'clean' ||
        (current.mergeable_state === 'unstable' && onlyPromotionPending())
      if (ready) {
        const result = api('pulls/' + pr.number + '/merge', 'PUT', { sha, merge_method: 'merge' })
        assert(result.merged && result.sha, 'GitHub did not merge the release PR')
        // A merge made with GITHUB_TOKEN does not start a push workflow.
        api('actions/workflows/release.yml/dispatches', 'POST', {
          ref: 'main', inputs: { expected_sha: result.sha },
        })
        return
      }
      if (current.mergeable === false) throw new Error('Release PR has conflicts')
      await sleep(10000)
    }
    throw new Error('Check branch protections and reviews on PR #' + pr.number)
  }

  function release(expected, validate) {
    if (expected) assert.equal(sha, expected, 'Unexpected main commit')
    const pr = merged('rc', 'main', sha)
    if (!pr && !expected) return
    assert(pr && versionPR(pr.head.sha), 'Expected a merged version PR promoted from rc')
    assert.equal(tip('main'), sha, 'main has moved')
    return validate(pr.head.sha)
  }

  return { needsVersion, approve, promote, release }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { GITHUB_REPOSITORY: repo, GITHUB_SHA: sha, GITHUB_RUN_ID: runId, GITHUB_OUTPUT, PR_NUMBER, EXPECTED_SHA } = process.env
  assert(repo && sha && process.env.GH_TOKEN && process.env.GITHUB_ACTIONS === 'true')
  const flow = pipeline({ repo, sha, runId })
  const command = process.argv[2]
  if (command === 'version') {
    if (git('diff', '--name-only', 'origin/main', 'HEAD') && flow.needsVersion()) {
      appendFileSync(GITHUB_OUTPUT, 'needed=true\n')
    }
  } else if (command === 'approve') {
    await flow.approve(PR_NUMBER)
  } else if (command === 'promote') {
    if (git('diff', '--name-only', 'origin/main', 'HEAD')) {
      await flow.promote(main => {
        assert.equal(git('rev-parse', 'origin/main'), main, 'Fetch the latest main before promotion')
        publicURL('SITE_ORIGIN')
        publicURL('REPOSITORY_URL')
        assert.equal(git('diff', '--name-only', 'HEAD...origin/main'), '', 'Sync main into rc before release')
        return releaseVersion('origin/main')
      })
    }
  } else if (command === 'release') {
    const version = flow.release(EXPECTED_SHA, head => {
      assert.equal(git('rev-parse', 'HEAD^2'), head, 'Expected a merge commit from rc')
      assert.equal(git('diff', '--name-only', 'HEAD^2', 'HEAD'), '', 'Unexpected changes on main')
      return releaseVersion('HEAD^1')
    })
    if (version) appendFileSync(GITHUB_OUTPUT, 'version=' + version + '\n')
  } else throw new Error('Unknown command ' + command)
}

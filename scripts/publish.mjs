import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import root from '../package.json' with { type: 'json' }

const registry = 'https://registry.npmjs.org'
const { GITHUB_API_URL, GITHUB_REPOSITORY, GITHUB_SHA, GH_TOKEN, VERSION } = process.env

async function metadata(url, token) {
  const headers = token ? { Authorization: 'Bearer ' + token } : {}
  const response = await fetch(url, { headers, signal: AbortSignal.timeout(30000) })
  if (response.status === 404) return
  assert(response.ok, 'Failed to check ' + url + ' (HTTP ' + response.status + ')')
  return response.json()
}

export async function publish({ version, sha, github, npm, read, run }) {
  const tag = 'v' + version
  const file = (name, extension) => './release-files/doodlepop-ui-' + name + '-' + version + extension
  const site = file('site', '.tar.gz')
  assert(read(site).length > 0)
  assert.equal((await github('commits/main')).sha, sha, 'main changed before publication')
  const ref = await github('git/ref/tags/' + tag)
  if (ref) assert.equal(ref.object.sha, sha, 'Tag already belongs to a different commit')

  // Check both packages before publishing either. A rerun may have published just one.
  const tarballs = []
  const pending = []
  for (const name of ['react', 'mcp']) {
    const path = file(name, '.tgz')
    tarballs.push(path)
    const integrity = 'sha512-' + createHash('sha512').update(read(path)).digest('base64')
    const existing = await npm('@doodlepop-ui%2F' + name + '/' + version)
    if (existing) assert.equal(existing.dist.integrity, integrity, 'Different package already published for ' + path)
    else pending.push(path)
  }
  for (const path of pending) {
    run('npm', ['publish', path, '--registry', registry, '--access', 'public', '--ignore-scripts'])
  }

  const assets = [...tarballs, site]
  const release = await github('releases/tags/' + tag)
  if (!release) {
    run('gh', ['release', 'create', tag, '--target', sha, '--title', 'Doodlepop UI ' + tag, '--generate-notes', ...assets])
    return
  }
  assert(ref, 'Release has no matching tag')
  const missing = assets.filter(path => !release.assets.some(asset => path.endsWith('/' + asset.name)))
  if (missing.length) run('gh', ['release', 'upload', tag, ...missing])
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  assert(process.env.GITHUB_ACTIONS === 'true' && process.env.GITHUB_REF === 'refs/heads/main')
  assert(GITHUB_SHA && GH_TOKEN && GITHUB_API_URL && GITHUB_REPOSITORY)
  assert.equal(VERSION, root.version)
  assert.match(VERSION, /^\d+\.\d+\.\d+$/)
  await publish({
    version: VERSION,
    sha: GITHUB_SHA,
    github: path => metadata(GITHUB_API_URL + '/repos/' + GITHUB_REPOSITORY + '/' + path, GH_TOKEN),
    npm: path => metadata(registry + '/' + path),
    read: readFileSync,
    run: (command, args) => execFileSync(command, args, { stdio: 'inherit' }),
  })
}

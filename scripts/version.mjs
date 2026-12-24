import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import root from '../package.json' with { type: 'json' }

const read = path => readFileSync(path, 'utf8')
const pending = () => readdirSync('.changeset').filter(name => name.endsWith('.md') && name !== 'README.md')

function prepare() {
  if (pending().some(name => !/^---\s*---/.test(read('.changeset/' + name)))) return
  const sha = execFileSync('git', ['rev-parse', '--short', 'HEAD'], { encoding: 'utf8' }).trim()
  writeFileSync('.changeset/automatic-patch.md', [
    '---', '"@doodlepop-ui/react": patch', '"@doodlepop-ui/mcp": patch', '---', '',
    'Ship the changes on rc through ' + sha + '.', '',
  ].join('\n'), { flag: 'wx' })
}

function version() {
  prepare()
  execFileSync('pnpm', ['exec', 'changeset', 'version'], { stdio: 'inherit' })
  const versions = ['react', 'mcp'].map(name => JSON.parse(read('packages/' + name + '/package.json')).version)
  const next = versions[0]
  assert(next !== root.version && versions.every(value => value === next), 'React and MCP must advance together')
  assert.deepEqual(pending(), [], 'Unconsumed changesets')
  const log = read('CHANGELOG.md')
  assert(log.includes('## Unreleased\n'), 'Missing Unreleased section')
  const details = ['react', 'mcp'].map(name =>
    '[' + name + '](packages/' + name + '/CHANGELOG.md#' + next.replaceAll('.', '') + ')')
  writeFileSync('CHANGELOG.md', log.replace('## Unreleased\n',
    '## Unreleased\n\n## ' + next + '\n\nPackage notes for ' + details.join(' and ') + '.\n'))
  writeFileSync('package.json', JSON.stringify({ ...root, version: next }, null, 2) + '\n')
}

if (process.argv[2] === '--prepare') prepare()
else version()

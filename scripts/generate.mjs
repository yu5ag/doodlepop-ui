import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import ts from 'typescript'
import { describe } from './api.mjs'
import { fontFace } from './font.mjs'
import root from '../package.json' with { type: 'json' }
import react from '../packages/react/package.json' with { type: 'json' }
import descriptions from '../packages/react/catalog.json' with { type: 'json' }
import * as api from '../packages/react/dist/index.js'

const site = new URL(process.env.SITE_ORIGIN || root.homepage)
assert(!site.search && !site.hash && !site.username && !site.password && ['https:','http:'].includes(site.protocol), 'Invalid SITE_ORIGIN')
const homepage = site.href.replace(/\/$/, '')
const license = readFileSync('LICENSE','utf8')
const notice = '/*!\n' + license + '*/\n'
const helpers = new Map([['palette','ts'],['props','ts'],['field','ts'],['selection','ts'],['navigation','tsx'],['titlebar','tsx']])
const registryUrl = slug => `${homepage}/r/${slug}.json`
const read = path => readFileSync('packages/react/' + path, 'utf8')
const json = (path, value) => writeFileSync(path, JSON.stringify(value, null, 2) + '\n')
const css = notice + fontFace('nunito', 'Nunito', '200 1000') + fontFace('dynapuff', 'DynaPuff', '400 700') + read('src/styles.css')
const target = 'styles/' + root.name + '.css'
const docs = 'Import ' + target + ' once at the app entry.'
const items = [{
  name: 'styles', type: 'registry:style', title: root.name + ' styles', docs,
  files: [{ type: 'registry:file', path: 'registry/styles.css', target, content: css }],
}]
const catalog = []

// Copy sibling components via this registry. Keep runtime packages on npm.
function copySource(slug, source) {
  const npm = new Set()
  const siblings = new Set(helpers.has(slug) ? [] : ['styles'])
  const file = ts.createSourceFile(slug + '.tsx', source, ts.ScriptTarget.Latest, true)
  for (const statement of [...file.statements].reverse()) {
    const spec = statement.moduleSpecifier
    if (!spec) continue
    const id = spec.text
    if (id.startsWith('.')) {
      const sibling = /^\.\/([a-z0-9-]+)\.js$/.exec(id)?.[1]
      const helper = helpers.has(sibling)
      assert(sibling && (helper || Object.hasOwn(descriptions, sibling)), slug + ': unknown sibling ' + id)
      siblings.add(sibling)
      const alias = helper ? '@/lib/doodlepop-' : '@/components/ui/'
      source = source.slice(0, spec.getStart(file)) + JSON.stringify(alias + sibling) + source.slice(spec.end)
      continue
    }
    const name = id.split('/').slice(0, id.startsWith('@') ? 2 : 1).join('/')
    if (Object.hasOwn(react.peerDependencies, name)) continue
    const version = react.dependencies[name]
    assert(version && !version.startsWith('workspace:'), slug + ': unresolved dependency ' + id)
    npm.add(name + '@' + version)
  }
  return { source, dependencies: [...npm], registryDependencies: [...siblings].map(registryUrl) }
}

for (const [name,ext] of helpers) {
  const { source, ...deps } = copySource(name, read('src/' + name + '.' + ext))
  items.push({
    name, type: 'registry:lib', title: 'Doodlepop ' + name, ...deps,
    files: [{ type: 'registry:lib', path: 'registry/doodlepop-' + name + '.' + ext, content: source }],
  })
}

for (const [slug, { description, setup, example, target, defaults, controlled }] of Object.entries(descriptions)) {
  assert(/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(slug) && !['index', 'registry', 'styles'].includes(slug), slug)
  const source = read('src/' + slug + '.tsx')
  assert(/^(['"])use client\1/.test(source), slug + ': missing client directive')
  const module = await import('../packages/react/dist/' + slug + '.js')
  const names = Object.keys(module)
  assert(names.length && names.every(name => name !== 'default' && api[name] === module[name]), slug + ': check public exports')
  const copy = copySource(slug, source)
  items.push({
    name: slug, title: names.join(', '), type: 'registry:ui', description,
    dependencies: copy.dependencies, registryDependencies: copy.registryDependencies,
    files: [{ path: 'registry/' + slug + '.tsx', type: 'registry:ui', content: copy.source }],
  })
  catalog.push({
    slug, description, setup: setup ?? '', example, exports: names, registryUrl: registryUrl(slug),
    usage: `import { ${names.join(', ')} } from '${react.name}'\nimport '${react.name}/styles.css'`,
    target, controlled: controlled ?? '', ...describe(slug, names[0], defaults),
  })
}
assert.deepEqual(catalog.flatMap(entry => entry.exports).sort(), Object.keys(api).sort(), 'Check catalog.json')

mkdirSync('dist/site/r', { recursive: true })
mkdirSync('dist/site/llms', { recursive: true })
const imports = catalog.flatMap(entry=>entry.exports).join(', ')
const previews = catalog.map(({slug,example})=>JSON.stringify(slug) + ': (' + example + ')')
const setups = catalog.filter(entry=>entry.setup).map(entry=>entry.setup)
const samples = catalog.filter(entry=>entry.controlled).map(entry=>entry.controlled.replace('function Example(', 'function ' + entry.exports[0] + 'Example('))
writeFileSync('dist/previews.tsx', [
  "import { useState } from 'react'",
  "import { " + imports + " } from '@doodlepop-ui/react'",
  ...setups, 'export const previews = {', previews.join(',\n'), '}', ...samples,
].join('\n'))
writeFileSync('dist/site/LICENSE.txt', license)
writeFileSync('packages/react/dist/styles.css', css)
json('packages/mcp/catalog.json', catalog)
for (const item of items) {
  json('dist/site/r/' + item.name + '.json', {
    $schema: 'https://ui.shadcn.com/schema/registry-item.json', ...item,
  })
}
json('dist/site/r/registry.json', {
  $schema: 'https://ui.shadcn.com/schema/registry.json', name: root.name, homepage,
  items: items.map(item => ({ ...item, files: item.files.map(({ content, ...file }) => file) })),
})

const links = ['# ' + root.name, '']
for (const entry of catalog) {
  const title = entry.exports.join(', ')
  links.push(`- [${title}](${homepage}/llms/${entry.slug}.md): ${entry.description}`)
  const props = entry.props.map(p=>'- `' + p.name + '` ' + (p.required ? '(required) ' : '') + '`' + p.type + '`' + (p.default ? ' — default `' + p.default + '`' : ''))
  const page = ['# ' + title, entry.description, '```tsx', entry.usage, '', ...(entry.setup ? [entry.setup, ''] : []), entry.example, '```',
    '## Props', entry.target, ...props, ...(entry.controlled ? ['## Controlled', '```tsx', "import { useState } from 'react'", entry.usage, entry.controlled, '```'] : []),
    '## Types', '```ts', entry.types, '```', entry.registryUrl, '']
  writeFileSync('dist/site/llms/' + entry.slug + '.md', page.join('\n'))
}
writeFileSync('dist/site/llms.txt', links.join('\n') + '\n')

import assert from 'node:assert/strict'
import { test } from 'node:test'
import { readFileSync, readdirSync } from 'node:fs'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { Button, Select, Switch, Checkbox, NumberField, BottomNav, SideMenu, DateField, TextArea, ListRow, IconButton, Fab, SegmentedControl, ToastProvider, useToast } from '@doodlepop-ui/react'
import catalog from '../mcp/catalog.json' with { type: 'json' }
import registry from '../../dist/site/r/registry.json' with { type: 'json' }

const read = path => readFileSync(new URL(path, import.meta.url), 'utf8')
const item = slug => JSON.parse(read('../../dist/site/r/' + slug + '.json'))

test('Field IDs label the documented input and custom classes stay on the control', () => {
  for (const component of [Switch, Checkbox, NumberField]) {
    const html = renderToStaticMarkup(createElement(component, { label: 'Updates', id: 'updates', className: 'custom' }))
    assert.match(html, /<input [^>]*id="updates"/)
    assert.match(html, /<(span|div) [^>]*class="dp-[^"]+ custom"/)
    assert.equal(html.match(/id="updates"/g)?.length, 1)
  }
})

test('Switch exposes form state and matching CSS hooks', () => {
  const render = defaultChecked => renderToStaticMarkup(createElement(Switch, { label: 'Updates', defaultChecked }))
  const checked = render(true)
  assert.match(checked, /role="switch"/)
  assert.match(checked, /aria-checked="true"/)
  assert.match(checked, /data-checked=""/)
  assert.doesNotMatch(render(false), /data-checked=/)
  assert.match(read(import.meta.resolve('@doodlepop-ui/react/styles.css')), /\[data-checked\]/)
})

test('navigation shares current, link and disabled semantics', () => {
  for (const component of [BottomNav, SideMenu]) {
    const html = renderToStaticMarkup(createElement(component, {
      label: 'Studio', value: 'shop', items: [
        { label: 'Home', value: 'home' }, { label: 'Shop', value: 'shop', href: '/shop' },
        { label: 'Drafts', value: 'drafts', href: '/drafts', disabled: true },
      ],
    }))
    assert.match(html, /<nav aria-label="Studio"/)
    assert.match(html, /href="\/shop" aria-current="page"/)
    assert.doesNotMatch(html, /href="\/drafts"/)
    assert.match(html, /disabled/)
    assert.equal(html.match(/aria-current/g).length, 1)
  }
})

test('DateField and TextArea connect the label, input and error', () => {
  for (const component of [DateField, TextArea]) {
    const html = renderToStaticMarkup(createElement(component, { label: 'Plan', id: 'plan', error: 'Required', 'aria-describedby': 'hint' }))
    assert.match(html, /<label for="plan">/)
    const errorId = /role="alert"[^>]* id="([^"]+)"/.exec(html)[1]
    assert.match(html, new RegExp('<(input|textarea) [^>]*aria-describedby="hint ' + errorId + '"'))
    assert.equal(html.match(/id="plan"/g).length, 1)
  }
})

test('ListRow picks an element that matches its behavior', () => {
  const render = props => renderToStaticMarkup(createElement(ListRow, { title: 'Orders', ...props }))
  assert.match(render({}), /^<div /)
  assert.match(render({ href: '/orders' }), /^<a href="\/orders"/)
  assert.match(render({ onClick() {} }), /^<button type="button"/)
  assert.match(render({ href: '/orders', disabled: true }), /^<button [^>]*disabled=""/)
  assert.match(render({ selected: true }), /aria-current="true"/)
  assert.doesNotMatch(render({ description: '', leading: false, trailing: '' }), /<small|dp-row-slot/)
})

test('icon controls keep an accessible name', () => {
  const render = (component, props) => renderToStaticMarkup(createElement(component, props, '+'))
  assert.match(render(IconButton, { label: 'Add' }), /aria-label="Add"/)
  assert.match(render(Fab, { label: 'Add' }), /aria-label="Add"/)
  assert.doesNotMatch(render(Fab, { label: 'Add', extended: true }), /aria-label/)
  assert.match(render(Fab, { label: 'Add', extended: 'md' }), /aria-label="Add"/)
  const items = [{ value: 'list', label: 'List', icon: '=' }]
  assert.match(renderToStaticMarkup(createElement(SegmentedControl, { label: 'View', items, hideLabels: true })), /aria-label="List"/)
})

test('Select and NumberField keep their plain markup until they need a frame', () => {
  const plain = renderToStaticMarkup(createElement(Select, { label: 'Shop', items: [] }))
  assert.match(plain, /^<button [^>]*aria-label="Shop"/)
  assert.doesNotMatch(plain, /dp-field/)
  assert.doesNotMatch(renderToStaticMarkup(createElement(NumberField, { label: 'Copies' })), /dp-field|<label/)
  const framed = renderToStaticMarkup(createElement(Select, { label: 'Shop', items: [], error: '' }))
  assert.match(framed, /^<div class="dp-field"><button /)
  assert.doesNotMatch(framed, /role="alert"/)
})

test('a loading Button stays named and focusable', () => {
  const html = renderToStaticMarkup(createElement(Button, { loading: true }, 'Save'))
  assert.match(html, /aria-busy="true"/)
  assert.match(html, /aria-disabled="true"/)
  assert.doesNotMatch(html, / disabled=/)
  assert.match(html, />Save</)
  assert.doesNotMatch(renderToStaticMarkup(createElement(Button, null, 'Save')), /aria-busy|dp-spinner/)
})

test('useToast works during server rendering and needs a provider', () => {
  const Probe = () => typeof useToast().add
  assert.equal(renderToStaticMarkup(createElement(ToastProvider, null, createElement(Probe))), 'function')
  assert.throws(() => renderToStaticMarkup(createElement(Probe)))
})

test('registry, public types and text pages agree', () => {
  assert.match(read('dist/index.js'), /^['"]use client['"]/)
  assert.equal(item('styles').files[0].content, read('dist/styles.css'))
  assert.deepEqual(registry.items.map(i => i.name), ['styles', 'palette', 'props', 'field', 'selection', 'navigation', 'titlebar', ...catalog.map(c => c.slug)])
  const files = readdirSync(new URL('../../dist/site/r/', import.meta.url))
  assert.deepEqual(files.sort(), ['registry.json', ...registry.items.map(i => i.name + '.json')].sort(),
    'Unexpected registry files. Rebuild in a clean workspace after renaming or removing components.')
  const complete = new Set()
  function visit(slug, ancestors = []) {
    assert(!ancestors.includes(slug), 'Dependency cycle: ' + [...ancestors, slug].join(' -> '))
    if (complete.has(slug)) return
    const entry = item(slug)
    assert.equal(entry.name, slug)
    for (const url of entry.registryDependencies ?? []) {
      const dep = registry.items.find(i => url === registry.homepage + '/r/' + i.name + '.json')
      assert(dep, url)
      visit(dep.name, [...ancestors, slug])
    }
    complete.add(slug)
  }
  for (const entry of catalog) {
    visit(entry.slug)
    const source = item(entry.slug).files[0].content
    assert.match(source, /^(['"])use client\1/)
    assert(!source.includes('@doodlepop-ui/react'))
    const declaration = read('dist/' + entry.slug + '.d.ts')
    if (declaration.includes('./navigation.js')) {
      assert(entry.types.includes('export type NavigationItem'))
      assert(entry.types.includes('export type NavigationProps'))
      assert(entry.types.includes('export declare function ' + entry.exports[0]))
      assert(source.includes('@/lib/doodlepop-navigation'))
    }
    assert(entry.types.includes('export type ' + entry.exports[0] + 'Props'))
    assert(entry.target)
    assert.doesNotMatch(JSON.stringify(entry), /node_modules|\/home\/|\/Users\//)
    assert(entry.types.includes('export type ElementProps'))
    for (const key of ['id','style','ref','className']) assert(entry.props.some(prop=>prop.name === key))
    assert(!entry.types.includes("from './"))
    const page = read('../../dist/site/llms/' + entry.slug + '.md')
    assert(page.includes(entry.types) && page.includes(entry.registryUrl))
    assert(read('../../dist/site/llms.txt').includes('/llms/' + entry.slug + '.md'))
  }
})

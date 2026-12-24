import { build } from 'esbuild'
import { writeFileSync } from 'node:fs'
import { fontFace } from './font.mjs'

const result = await build({
  entryPoints: ['playground/index.tsx'],
  jsx: 'automatic', bundle: true, minify: true, write: false, outdir: 'dist',
  define: { __PUBLIC__: JSON.stringify(Boolean(process.env.SITE_ORIGIN)), 'process.env.NODE_ENV': '"production"' },
  legalComments: 'inline',
})
const js = result.outputFiles.find(file=>file.path.endsWith('.js')).text
const css = result.outputFiles.find(file=>file.path.endsWith('.css')).text

const fontFaces = fontFace('caveat', 'Caveat', '400 700')
const html = page => `<!doctype html>
<html lang="en" data-page="${page}">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Doodlepop UI · React component library</title>
<link rel="icon" href="data:,">
<style>${fontFaces}\n${css}</style></head>
<body><div id="root"></div><script>${js.replaceAll('</script', '<\\/script')}</script></body></html>`
for (const page of ['components', 'colors', 'examples']) {
  const filename = page === 'components' ? 'index' : page
  writeFileSync('dist/site/' + filename + '.html', html(page))
}

import { mkdirSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { build } from 'esbuild'
import { chromium } from 'playwright'
import { fontFace } from './font.mjs'

const { outputFiles } = await build({
  entryPoints: ['playground/readme.tsx'], jsx: 'automatic',
  bundle: true, write: false, outdir: 'dist', define: { 'process.env.NODE_ENV': '"production"' },
})
const asset = ext => outputFiles.find(file => file.path.endsWith(ext)).text
const directory = 'docs/images'
mkdirSync(directory, { recursive: true })

async function recordPlayground(section) {
  const images = []
  const pointer = section.locator('.pointer')
  const origin = await section.boundingBox()
  // An opaque recording lets FFmpeg store only the pixels that change between frames.
  const capture = () => section.screenshot({ scale: 'css', animations: 'disabled' })
  let x = 325
  let y = 164
  const start = await capture()
  for (let i = 0; i < 6; i++) images.push(start)
  for (const name of ['pink', 'lg', 'round', 'sky', 'Reset']) {
    const button = section.getByRole('button', { name, exact: true })
    const box = await button.boundingBox()
    const nextX = box.x - origin.x + box.width / 2
    const nextY = box.y - origin.y + box.height / 2
    for (let i = 1; i <= 8; i++) {
      const t = (1 - Math.cos(Math.PI * i / 8)) / 2
      const left = Math.round(x + t * (nextX - x))
      const top = Math.round(y + t * (nextY - y))
      await pointer.evaluate((node, pos) => { node.style.transform = pos }, `translate(${left}px,${top}px)`)
      images.push(await capture())
    }
    await button.click()
    const result = await capture()
    for (let i = 0; i < 9; i++) images.push(result)
    x = nextX
    y = nextY
  }
  execFileSync('ffmpeg', [
    '-loglevel', 'error', '-y', '-framerate', '16', '-f', 'image2pipe', '-i', 'pipe:0',
    '-filter_complex', 'split[a][b];[a]palettegen[p];[b][p]paletteuse=dither=none',
    '-loop', '1', directory + '/playground.gif',
  ], { input: Buffer.concat(images), timeout: 30000 })
}

const browser = await chromium.launch()
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 2, reducedMotion: 'reduce' })
  page.setDefaultTimeout(5000)
  page.on('pageerror', error => { throw error })
  await page.setContent('<!doctype html><html lang="en"><meta charset="utf-8"><div id="root"></div></html>')
  await page.addStyleTag({ content: fontFace('caveat', 'Caveat', '400 700') + asset('.css') })
  await page.addScriptTag({ content: asset('.js') })
  await page.locator('.invite').waitFor()
  await page.evaluate(() => document.fonts.ready)
  for (const section of await page.locator('[data-image]').all()) {
    await section.evaluate(active => {
      for (const image of document.querySelectorAll('[data-image]')) image.hidden = image !== active
    })
    const name = await section.getAttribute('data-image')
    const path = directory + '/' + name + '.png'
    const scale = await section.getAttribute('data-scale') || 'device'
    await section.screenshot({ path, scale, omitBackground: true, animations: 'disabled' })
    if (name === 'playground') await recordPlayground(section)
    console.log(path)
  }
} finally {
  await browser.close()
}

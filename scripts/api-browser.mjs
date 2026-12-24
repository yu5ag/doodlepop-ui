import assert from 'node:assert/strict'
import { mkdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { chromium } from 'playwright'
import { build } from 'esbuild'
import catalog from '../packages/mcp/catalog.json' with {type:'json'}

export async function exercise(fixture, shots) {
  const errors = []
  const result = await build({entryPoints:[fixture],bundle:true,jsx:'automatic',write:false,outdir:'dist'})
  const asset = ext=>result.outputFiles.find(file=>file.path.endsWith(ext)).text
  const browser = await chromium.launch()
  try {
    const page = await browser.newPage({viewport:{width:1000,height:930}})
    page.setDefaultTimeout(3500)
    page.on('pageerror',error=>errors.push(error.message))
    page.on('console',message=>{ if (message.type()==='error') errors.push(message.text().slice(0,200)) })
    await page.setContent('<!doctype html><html lang="en"><meta charset="utf-8"><div id="root"></div></html>')
    await page.addStyleTag({content:asset('.css')+'body{margin:0;max-width:900px}.samples{display:grid;grid-template-columns:1fr 1fr;padding:24px;gap:32px}@media(max-width:720px){.samples{grid-template-columns:1fr}}'})
    await page.addScriptTag({content:asset('.js')})
    const at = s=>page.locator(s)
    const click = label=>page.getByRole('button',{name:label,exact:true}).click()
    const css = (selector,key)=>at(selector).evaluate((el,k)=>getComputedStyle(el)[k],key)
    await at('.dp-question button').click()
    await page.evaluate(()=>document.fonts.ready)
    for (const width of [1000,390]) {
      await page.setViewportSize({width,height:930})
      await page.emulateMedia({reducedMotion:width<700?'reduce':'no-preference'})
      assert.equal(await css('#heading','rotate'),'none')
      assert.equal(await css('.dp-accordion-icon','rotate'),'45deg')
      assert.equal(await css('.dp-progress .dp-fill','animationName'),width<700?'none':'dp-loop')
      assert(await at('.dp-progress .dp-fill').evaluate(el=>el.offsetHeight>0))
      assert.equal(await css('.pink','backgroundColor'),'rgb(255, 150, 197)')
      assert.equal(await css('.dp-card .outside','color'),'rgb(255, 253, 246)')
      assert.equal(await css('.dp-card .dp-field','color'),'rgb(255, 253, 246)')
      assert.equal(await css('.dp-card .dp-box','color'),'rgb(23, 21, 26)')
      if (shots) await at('.samples').screenshot({path:shots+'/components-'+width+'.png'})
    }
    await page.setViewportSize({width:1000,height:930})
    await page.addStyleTag({content:'html { color-scheme: light dark; }'})
    for (const colorScheme of ['light','dark','light']) {
      await page.emulateMedia({colorScheme})
      const dark = colorScheme === 'dark'
      const ink = 'rgb(23, 21, 26)'
      const paper = 'rgb(255, 253, 246)'
      assert.equal(await css('.dp-progress','color'),dark ? paper : ink)
      assert.equal(await css('.dp-radios label:first-child','color'),dark ? paper : ink)
      assert.equal(await css('label[for="name"]','color'),dark ? paper : ink)
      assert.equal(await css('.dp-field:has(#name) .dp-error','color'),dark ? 'rgb(255, 150, 197)' : 'rgb(135, 0, 34)')
      assert.equal(await css('#name','color'),ink)
      assert.equal(await css('.dp-card .outside','color'),paper)
    }
    const active = ()=>at('.test-tab[aria-selected=true]').allTextContents()
    assert.deepEqual(await active(),['B'])
    await click('Both')
    await at('.test-tab').first().click()
    assert.deepEqual(await at('.test-panel:visible').allTextContents(), ['Page A'])
    await at('.test-tab').last().click()
    assert.deepEqual(await at('.test-panel:visible').allTextContents(), ['Page B'])
    await click('Aonly')
    assert.deepEqual(await active(),['A'])
    assert.deepEqual(await at('nav:not([aria-label=Links]):not(.dp-pages) [aria-current]').allTextContents(),['A','A'])
    await click('Disabled')
    assert.deepEqual(await active(),[])
    assert.equal(await at('nav [data-disabled][aria-current]').count(),0)
    await click('Empty')
    await click('FirstDisabled')
    assert.deepEqual(await active(),['B'])
    await page.waitForFunction(()=>document.querySelector('#events').textContent==='A,B,A,none,B')
    assert.equal(await at('[data-custom-link]').count(),1)
    assert.equal(await at('.dp-pages button').count(),7)
    await click('Resize')
    await click('Resize')
    assert.equal(await at('.dp-pages [aria-current]').innerText(),'2')
    assert.equal(await page.getByRole('textbox',{name:'Name',exact:true}).count(),1)
    for (const selector of ['#name','#pass']) {
      const ids=(await at(selector).getAttribute('aria-describedby')).split(' ')
      assert.equal(ids[0],'hint')
      assert.equal(await at('[id="'+ids[1]+'"]').getAttribute('role'),'alert')
    }
    assert.equal(await css('.custom','maxWidth'),'420px')
    assert.equal(await at('.custom input.field-slot').count(),1)
    await click('Find')
    assert.equal(await at('input[name=search]').evaluate(el=>el===document.activeElement),true)
    await at('input[name=search]').fill('new')
    await click('Reset')
    await page.waitForFunction(()=>new FormData(document.querySelector('form')).get('search')==='initial')
    assert.equal(await at('[role=slider],input[type=range]').first().getAttribute('aria-valuetext'),'5 km/h')
    await click('Add one')
    assert.equal(await at('.dp-counter input').inputValue(),'6')
    assert.equal(await css('#scopebtn','borderTopWidth'),'6px')
    assert.match(await css('#scopebtn','boxShadow'),/10px 10px/)
    await click('Open')
    await at('#scope .test-dialog').waitFor()
    await page.waitForFunction(()=>document.activeElement?.closest('.test-dialog') && document.activeElement.tagName==='INPUT')
    assert.equal(await css('.test-dialog','backgroundColor'),'rgb(255, 170, 51)')
    await page.keyboard.press('Escape')
    await at('.test-dialog').waitFor({state:'detached'})
    await click('Bag')
    assert.equal(await css('.dp-drawer','width'),'280px')
    await page.keyboard.press('Escape')
    await at('.dp-drawer').waitFor({state:'detached'})
    assert.equal(await at('.dp-select.outside.trigger[data-testid=status]').getAttribute('aria-describedby'),'hint')
    await at('.dp-select').click()
    await at('#scope .options').waitFor()
    assert.equal(await at('#clicks').innerText(),'2')
    await page.keyboard.press('Escape')
    await click('Actions')
    await at('.test-menu').waitFor()
    assert.equal(await at('#open').innerText(),'true')
    await page.keyboard.press('Escape')
    assert.deepEqual(errors,[])
  } finally { await browser.close() }
}

async function reference(shots) {
  const browser=await chromium.launch()
  try {
    const errors=[]
    const p=await browser.newPage({colorScheme:'light',reducedMotion:'reduce'})
    p.on('pageerror',error=>errors.push(error.message))
    p.setDefaultTimeout(3000)
    await p.goto(new URL('../dist/site/index.html',import.meta.url).href)
    for(const width of [1280,390]) {
      await p.setViewportSize({width,height:900})
      if(width===390) await p.getByRole('button',{name:'Dark mode'}).click()
      for(const entry of catalog) {
        const name=entry.exports[0]
        await p.getByRole('button',{name:'View '+name+' code'}).click()
        const dlg=p.locator('.docs')
        await dlg.locator('.stage').waitFor()
        if (name==='Dialog') {
          await dlg.getByRole('button',{name:'320px'}).click()
          assert((await dlg.locator('pre').textContent()).includes('320px'))
        }
        if (name==='Button') {
          await dlg.getByRole('button',{name:'pink',exact:true}).click()
          assert.equal(await dlg.locator('.stage button').getAttribute('data-dp-tone'),'pink')
          assert((await dlg.locator('pre').textContent()).includes('tone="pink"'))
          if(shots) await p.screenshot({path:shots+'/playground-'+width+'.png'})
        }
        assert(await dlg.evaluate(el=>el.scrollWidth<=el.clientWidth+1),name+' preview at '+width)
        await dlg.getByRole('tab',{name:'Props',exact:true}).click()
        assert.equal(await dlg.locator('tbody tr').count(),entry.props.length)
        assert(await dlg.evaluate(el=>el.scrollWidth<=el.clientWidth+1),name+' props at '+width)
        await p.keyboard.press('Escape')
        await dlg.waitFor({state:'detached'})
      }
    }
    assert.deepEqual(errors,[])
  } finally { await browser.close() }
}

if (process.argv[1] && import.meta.url===pathToFileURL(resolve(process.argv[1])).href) {
  const shots=process.env.SHOTS
  if (shots) mkdirSync(shots,{recursive:true})
  await exercise('scripts/fixture.tsx',shots)
  await reference(shots)
  console.log('Composition, state, accessibility attributes and all component references passed')
}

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
      assert.equal(await css('.samples .dp-card .dp-field','color'),'rgb(255, 253, 246)')
      assert.equal(await css('.samples .dp-card .dp-box','color'),'rgb(23, 21, 26)')
      if (shots) await at('.samples').screenshot({path:shots+'/components-'+width+'.png'})
    }
    await page.setViewportSize({width:1000,height:930})
    await page.addStyleTag({content:'html { color-scheme: light dark; }'})
    for (const colorScheme of ['light','dark','light']) {
      await page.emulateMedia({colorScheme})
      const dark = colorScheme === 'dark'
      const ink = 'rgb(23, 21, 26)'
      const paper = 'rgb(255, 253, 246)'
      const slate = 'rgb(48, 48, 48)'
      assert.equal(await css('.dp-progress','color'),dark ? paper : ink)
      assert.equal(await css('.dp-radios label:first-child','color'),dark ? paper : ink)
      assert.equal(await css('label[for="name"]','color'),dark ? paper : ink)
      assert.equal(await css('.dp-field:has(#name) .dp-error','color'),dark ? 'rgb(255, 150, 197)' : 'rgb(135, 0, 34)')
      assert.equal(await css('#name','color'),dark ? paper : ink)
      assert.equal(await css('.dp-box:has(#name)','backgroundColor'),dark ? slate : paper)
      assert.equal(await css('.dp-date:has(#due)','colorScheme'),'light dark')
      assert.equal(await css('.dp-card .outside','color'),paper)
      assert.equal(await css('[data-testid=static-row]','color'),dark ? paper : ink)
      assert.equal(await css('#note','color'),dark ? paper : ink)
      assert.equal(await css('#painted','backgroundColor'),'rgb(255, 220, 57)')
      for (const selector of ['#painted .dp-box','#fixed-light .dp-box']) {
        assert.equal(await css(selector,'backgroundColor'),paper)
        assert.equal(await css(selector,'borderTopColor'),ink)
      }
      assert.equal(await css('#painted .dp-field','color'),ink)
      assert.equal(await css('#recolored .dp-box','borderTopColor'),'rgb(0, 128, 128)')
      assert.match(await css('#recolored .dp-box','boxShadow'),/^rgb\(1, 2, 3\)/)
      assert.equal(await css('#recolored .dp-button','color'),ink)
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
    await at('.test-menu').waitFor({state:'detached'})
    await additions(page)
    assert.deepEqual(errors,[])
  } finally { await browser.close() }
}

async function additions(page) {
  const at = s=>page.locator(s)
  const role = (type,name)=>page.getByRole(type,{name,exact:true})
  const css = (selector,key)=>at(selector).evaluate((el,k)=>getComputedStyle(el)[k],key)
  const logged = text=>page.waitForFunction(value=>document.querySelector('#log').textContent.endsWith(value),text)

  await role('button','Upload').click()
  const toast = at('.dp-toast')
  await toast.waitFor()
  await role('button','Upload').click()
  assert.equal(await toast.count(),1)
  assert.equal(await toast.getAttribute('data-dp-tone'),'sky')
  assert.equal(await at('.test-toasts').getAttribute('data-side'),'top')
  assert(await at('.test-toasts').evaluate(el=>el.getBoundingClientRect().top < 40 && el.getBoundingClientRect().right > innerWidth - 40))
  await role('button','Finish').click()
  await toast.getByText('Uploaded').waitFor()
  assert.equal(await toast.getByText('2 files').count(),1)
  assert.equal(await at('#toast-icon').count(),1)
  await page.keyboard.press('F6')
  assert(await at('.test-toasts').evaluate(el=>el.contains(document.activeElement)))
  await role('button','Undo').click()
  await toast.waitFor({state:'detached'})
  await logged('undo,closed')
  await role('button','Brief').click()
  await toast.waitFor()
  await page.mouse.move(0,800)
  await toast.waitFor({state:'detached'})
  await role('button','Urgent').click()
  await page.getByRole('alert').filter({hasText:'Offline'}).waitFor()
  assert.equal(await css('.dp-toast','color'),'rgb(255, 253, 246)')
  await role('button','Clear toasts').click()
  await toast.waitFor({state:'detached'})
  await role('button','Share').click()
  const dialog = role('dialog','Share')
  await dialog.getByRole('button',{name:'Upload'}).click()
  await toast.hover()
  await role('button','Hide').click()
  await toast.waitFor({state:'detached'})
  assert(await dialog.isVisible(),'Dismissing a toast keeps the dialog open')
  await page.keyboard.press('Escape')
  await dialog.waitFor({state:'detached'})

  const view = role('radiogroup','View')
  assert(await view.getByRole('radio',{name:'A'}).isChecked())
  await view.getByRole('radio',{name:'A'}).press('ArrowRight')
  assert(await view.getByRole('radio',{name:'B'}).isChecked())
  await logged('view b')
  const thumb = at('.test-segments .dp-segment-thumb')
  await page.waitForFunction(()=>{
    const box = selector=>document.querySelector('.test-segments '+selector).getBoundingClientRect()
    return Math.abs(box('.dp-segment-thumb').left-box('.dp-segment[data-checked]').left)<1
  })
  await view.getByRole('radio',{name:'A'}).click()
  await logged('view a')
  await role('button','Drop A').click()
  await logged('view b')
  assert(await view.getByRole('radio',{name:'B'}).isChecked())
  assert.equal(await thumb.count(),1)
  const controlled = role('radiogroup','Controlled view')
  await controlled.getByRole('radio',{name:'B'}).click()
  assert(await controlled.getByRole('radio',{name:'A'}).isChecked())

  assert.equal(await at('[data-testid=static-row]').evaluate(el=>el.tagName),'DIV')
  await role('switch','Row switch').click()
  assert(await role('switch','Row switch').isChecked())
  const link = role('link','Link Opens a page')
  assert.equal(await link.getAttribute('href'),'#row')
  assert.equal(await css('.test-row','borderTopStyle'),'solid')
  assert(await role('button','Unavailable').isDisabled())
  const details = role('button','Details')
  assert.equal(await details.getAttribute('aria-current'),'true')
  assert.equal(await css('.dp-row[aria-current]','backgroundColor'),'rgb(117, 232, 180)')
  await details.press('Enter')
  await role('dialog','Row details').waitFor()
  await page.keyboard.press('Escape')
  await role('dialog','Row details').waitFor({state:'detached'})
  assert(await details.evaluate(el=>el===document.activeElement))

  const data = ()=>at('#dates').evaluate(form=>Object.fromEntries(new FormData(form)))
  assert.deepEqual(await data(),{due:'2027-01-15',note:'First'})
  await at('#due').fill('2027-02-01')
  await logged('due 2027-02-01')
  await at('#note').fill('Two\nlines')
  await logged('note 9')
  assert.equal(await at('.custom-area textarea.area-slot[rows="2"]').count(),1)
  await role('button','Reset fields').click()
  assert.deepEqual(await data(),{due:'2027-01-15',note:'First'})
  await at('#due').fill('2026-12-31')
  assert.equal(await at('#due').evaluate(el=>el.validity.rangeUnderflow),true)
  for (const selector of ['#due','#note']) {
    const ids = (await at(selector).getAttribute('aria-describedby')).split(' ')
    assert.equal(ids[0],'hint')
    assert.equal(await at('[id="'+ids[1]+'"]').getAttribute('role'),'alert')
    assert.equal(await at(selector).getAttribute('aria-invalid'),'true')
  }
  assert(await role('textbox','Locked').isDisabled())
  assert.equal(await css('.dp-area:has([data-disabled])','opacity'),'0.55')

  const edit = await role('button','Edit').boundingBox()
  assert.deepEqual([edit.width,edit.height],[40,40])
  await role('button','Edit').press('Enter')
  await logged('edit')
  await role('button','Compose').click()
  await logged('compose')
  assert.equal(await css('.dp-fab[data-fixed]','position'),'fixed')
  assert(await role('button','New sketch').getByText('New sketch').isVisible())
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

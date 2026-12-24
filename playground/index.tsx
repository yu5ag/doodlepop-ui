import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowUpRight, Check, CodeXml, Copy, Moon, Search, Sun, X } from 'lucide-react'
import { Button, Dialog, Tabs, Tooltip } from '@doodlepop-ui/react'
import '@doodlepop-ui/react/styles.css'
import './page.css'
import { version } from '../package.json'
import catalog from '../packages/mcp/catalog.json'
import { Flower, Parade } from './art'
import { demos } from './demos'
import { Examples } from './examples'
import { codeSample, Customize, Properties } from './customize'

declare const __PUBLIC__: boolean

const pages = {
  components: ['Components', <>Hand-drawn React components. <em>Give them a try!</em></>],
  colors: ['Colors', 'Pick a color to copy its CSS variable.'],
  examples: ['Examples', 'Six interactive screens. Pick one to explore!']
}
type Page = keyof typeof pages
const pageSlugs = Object.keys(pages) as Page[]
const pageName = () => {
  const slug = location.hash.slice(1) || document.documentElement.dataset.page
  return pageSlugs.find(page=>page===slug) ?? 'components'
}
const groups = ['All', 'Navigation', 'Actions', 'Inputs', 'Display', 'Feedback', 'Layout']

function useCopy() {
  const [message,setMessage] = useState('')
  useEffect(()=>{
    if (!message) return
    const t = window.setTimeout(()=>setMessage(''),2000)
    return ()=>window.clearTimeout(t)
  },[message])
  async function copy(value:string) {
    try {
      await navigator.clipboard.writeText(value)
      setMessage('Copied!')
    } catch {
      const field = document.createElement('textarea')
      field.style.cssText = 'position:fixed;top:0;opacity:0'
      field.value = value
      const target = document.querySelector('[role="dialog"]') ?? document.body
      target.append(field)
      field.select()
      try {
        setMessage(document.execCommand('copy') ? 'Copied!' : 'Select manually')
      } finally { field.remove() }
    }
  }
  return { message, copy }
}

function Snippet({ text }: { text:string }) {
  const {message, copy} = useCopy()
  return <div className="snippet">
    <button onClick={()=>copy(text)}><Copy size={16}/>{message || 'Copy'}</button>
    <pre tabIndex={0}><code>{text}</code></pre>
  </div>
}

function Start() {
  return <Dialog className="docs" title="Get started" trigger={
    <Button className="get-started" shape="pill" tone="ink">Get started <ArrowUpRight size={19}/></Button>
  }>
    <Tabs label="Setup" items={[
      {value:'react', label:'React', content:<div className="instructions">
        {__PUBLIC__ ? <Snippet text="npm install @doodlepop-ui/react"/> : <>
          <p>Build the packages in the Doodlepop workspace.</p>
          <Snippet text={'pnpm install --frozen-lockfile\npnpm pack:all'}/>
          <p>Install the React tarball from dist/packages in your app.</p>
        </>}
        <p>Use React 19. Import the stylesheet once.</p>
        <Snippet text={catalog[0].usage+'\n\nexport function Demo() {\n  return '+catalog[0].example+'\n}'}/>
      </div>},
      {value:'shadcn', label:'shadcn', content:<div className="instructions">
        {!__PUBLIC__ && <><p>Start the local registry from the workspace root.</p>
        <Snippet text="pnpm build && pnpm preview"/></>}
        <p>In a shadcn project, add a component by URL. Import the copied styles/doodlepop-ui.css once.</p>
        <Snippet text={'pnpm dlx shadcn@4 add '+catalog[0].registryUrl}/>
      </div>},
      {value:'mcp', label:'MCP', content:<div className="instructions">
        <p>Use this stdio command in your MCP client with Node.js 22.13 or newer.</p>
        <Snippet text={__PUBLIC__?'npx -y @doodlepop-ui/mcp':'node /path/to/doodlepop-ui/packages/mcp/server.mjs'}/>
        <p>Use list_components to browse and get_component to see the types, examples and registry URL.</p>
      </div>}
    ]} />
  </Dialog>
}

function Code({entry}:{entry:typeof catalog[number]}) {
  const name=entry.exports[0]
  return <Dialog className="docs" title={name} description={entry.description} trigger={
    <button type="button" className="code-button" title={'View '+name+' code'} aria-label={'View '+name+' code'}><CodeXml size={22}/></button>
  }>
    <Tabs label="Code" items={[
      {value:'live',label:'Playground',content:<Customize entry={entry} snippet={text=><Snippet text={text}/>}/>},
      {value:'props',label:'Props',content:<Properties entry={entry}/>},
      {value:'react',label:'React',content:<div className="instructions">
        <Snippet text={codeSample(entry)}/>
        {entry.controlled && <><h3>Controlled</h3>
          <Snippet text={"import { useState } from 'react'\n"+entry.usage+'\n\n'+entry.controlled}/></>}
      </div>},
      {value:'api',label:'Types',content:<Snippet text={entry.types.trim()}/>},
      {value:'registry',label:'shadcn',content:<div className="instructions">
        {!__PUBLIC__ && <p>Start the local registry with pnpm preview.</p>}
        <Snippet text={'pnpm dlx shadcn@4 add '+entry.registryUrl}/>
        <Snippet text={codeSample(entry,"import { "+entry.exports.join(', ')+" } from '@/components/ui/"+entry.slug+"'\nimport '@/styles/doodlepop-ui.css'")}/>
      </div>}
    ]} />
  </Dialog>
}

function Gallery() {
  const search = useRef<HTMLInputElement>(null)
  const [group,setGroup] = useState('All')
  const [query,setQuery] = useState('')
  useEffect(()=>{
    function shortcut(event:KeyboardEvent) {
      if (event.key!=='/' || event.ctrlKey || event.metaKey || event.altKey) return
      if (document.querySelector('[role="dialog"]') || (event.target as HTMLElement).closest('input, textarea, [contenteditable]')) return
      event.preventDefault()
      search.current?.focus()
    }
    document.addEventListener('keydown',shortcut)
    return ()=>document.removeEventListener('keydown',shortcut)
  },[])
  const match = query.toLowerCase().replace(/[ -]/g,'')
  const entries = catalog.filter(entry=>
    (group==='All'||demos[entry.slug].group===group) && entry.exports[0].toLowerCase().includes(match))
  return <>
    <div className="tools">
      <div className="filters" role="group" aria-label="Category">
        {groups.map(filter=><button type="button" key={filter} aria-pressed={group===filter}
          onClick={e=>{setGroup(filter);e.currentTarget.scrollIntoView({block:'nearest',inline:'nearest'})}}>
          {filter}{filter==='All'&& <span>{catalog.length}</span>}
        </button>)}
      </div>
      <div className="search">
        <Search size={21} strokeWidth={2.6}/>
        <input type="search" autoComplete="off" aria-keyshortcuts="/" placeholder="Search components..." aria-label="Search components"
          ref={search} value={query} onChange={e=>setQuery(e.target.value)} />
        {query?<button className="plain" aria-label="Clear search" onClick={()=>{setQuery('');search.current?.focus()}}><X size={18}/></button>:<kbd>/</kbd>}
      </div>
    </div>
    <div className="gallery">
      {entries.map(entry=>{
        const {View,paint} = demos[entry.slug]
        return <article className={'sample '+paint} key={entry.slug}>
          <div className="sample-top"><h2>{entry.exports[0].replace(/([a-z])([A-Z])/g,'$1 $2')}</h2><Code entry={entry}/></div>
          <div className="live"><View/></div>
        </article>
      })}
    </div>
    {!entries.length && <div className="empty" role="status"><Flower/><h2>No matches</h2>
      <Button onClick={()=>{setQuery('');setGroup('All')}}>Reset filters</Button></div>}
  </>
}

function Swatch({tone}:{tone:string}) {
  const {message, copy} = useCopy()
  const property = '--dp-'+tone
  const color=getComputedStyle(document.documentElement).getPropertyValue(property).trim()
  return <button className="swatch" onClick={()=>copy('var('+property+')')} style={{colorScheme:'light',background:color,color:tone==='ink'?'var(--dp-paper)':'var(--dp-ink)'}}>
    <span className="row">{tone}<Copy size={20}/></span>
    <code>{message||color.toUpperCase()}</code>
    <span>{property}</span>
  </button>
}

function App() {
  const [page,setPage]=useState(pageName)
  const [systemTheme]=useState(()=>window.matchMedia('(prefers-color-scheme: dark)'))
  const [dark,setDark]=useState(()=>systemTheme.matches)
  useEffect(()=>{
    function syncTheme() { setDark(systemTheme.matches) }
    systemTheme.addEventListener('change',syncTheme)
    syncTheme()
    return ()=>systemTheme.removeEventListener('change',syncTheme)
  },[systemTheme])
  // Overlays mount under body, outside .site.
  useLayoutEffect(()=>{ document.documentElement.style.colorScheme = dark?'dark':'light' },[dark])
  useEffect(()=>{
    function syncPage() { setPage(pageName()); window.scrollTo(0,0) }
    window.addEventListener('hashchange',syncPage)
    window.addEventListener('popstate',syncPage)
    return ()=>{
      window.removeEventListener('hashchange',syncPage)
      window.removeEventListener('popstate',syncPage)
    }
  },[])
  function navigate(event: MouseEvent<HTMLAnchorElement>, next: Page) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    setPage(next)
    window.scrollTo(0,0)
    // Embedded HTML previews may resolve fragment links against the host document.
    if (window !== window.top || pageName() === next) return
    const url = new URL(location.href)
    url.hash = next
    try {
      history.pushState(null, '', url)
    } catch (error) {
      if (!(error instanceof DOMException && error.name === 'SecurityError')) throw error
      console.warn('Preview history is unavailable. The selected page stays in this view.', error)
    }
  }
  const themeLabel = dark?'Light mode':'Dark mode'
  let content: ReactNode = <Gallery/>
  if (page==='colors') content=<section className="swatches">
    {['lemon','pink','mint','sky','lilac','peach','paper','ink'].map(tone=><Swatch key={tone} tone={tone}/>)}
  </section>
  if (page==='examples') content=<Examples/>
  return <div className="site" data-theme={dark?'dark':'light'}>
    <header><div className="wrap header-row">
      <a className="brand" href="#components" onClick={event=>navigate(event,'components')}><Flower/>Doodlepop</a>
      <nav className="library-nav" aria-label="Library">
        {pageSlugs.map(slug=><a key={slug} href={'#'+slug} onClick={event=>navigate(event,slug)} aria-current={slug===page?'page':undefined}>
          {pages[slug][0]}
          {slug===page&&<svg aria-hidden="true" viewBox="0 0 115 10" preserveAspectRatio="none">
            <path d="M2 7Q35 1 112 5Q41 5 16 9" stroke="var(--dp-pink)" fill="none" strokeWidth="4" strokeLinecap="round"/>
          </svg>}
        </a>)}
      </nav>
      <div className="header-actions">
        <Tooltip content={themeLabel} side="bottom"><button className="theme" aria-label={themeLabel} onClick={()=>setDark(current=>!current)}>{dark?<Sun/>:<Moon/>}</button></Tooltip>
        <Start/>
      </div>
    </div></header>
    <main className="wrap">
      <section className={page==='examples'?'hero compact-hero':'hero'}>
        <div className="hero-title">
          <h1>{pages[page][0]}
            <svg className="underline" preserveAspectRatio="none" viewBox="0 0 480 30" aria-hidden="true">
              <path d="M5 18Q175-5 470 14Q255 9 74 25" fill="none" stroke="var(--dp-lemon)" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <svg className="rays" viewBox="0 0 60 60" aria-hidden="true">
              <path d="M6 30L14 7M23 37L48 17M30 53L55 50" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round"/>
            </svg>
          </h1>
          <p>{pages[page][1]}</p>
        </div>
        <Parade/>
      </section>
      {content}
    </main>
    <footer className="wrap"><Flower/>Doodlepop UI <span>v{version}</span></footer>
  </div>
}

createRoot(document.getElementById('root')!).render(<App/>)

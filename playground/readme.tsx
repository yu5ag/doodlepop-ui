import { createRoot } from 'react-dom/client'
import { CodeXml, Heart, PanelsTopLeft, Palette, Rocket, Shapes } from 'lucide-react'
import { Button } from '@doodlepop-ui/react'
import '@doodlepop-ui/react/styles.css'
import { LoveLetter, Parade, Sticker } from './art'
import { Dashboard } from './dashboard'
import { Login } from './account'
import { demos } from './demos'
import { Customize } from './customize'
import catalog from '../packages/mcp/catalog.json'
import './page.css'
import './examples.css'
import './readme.css'

const ink = 'var(--dp-ink)'
const paper = 'var(--dp-paper)'
const tones = ['lemon', 'pink', 'mint', 'sky', 'lilac', 'peach', 'paper', 'ink'] as const

function Spark({x, y, r, fill = paper}: {x:number; y:number; r:number; fill?:string}) {
  return <path transform={`translate(${x} ${y}) scale(${r/20})`} fill={fill} stroke={ink}
    d="M0-22Q2-3 18 0Q2 4 0 22Q-3 4-18 0Q-2-4 0-22Z" strokeWidth="3" strokeLinejoin="round" />
}

function Wordmark({viewBox = '0 0 1200 490'}: {viewBox?:string}) {
  const colors = ['lemon','pink','sky','mint','peach','lemon','pink','mint','sky']
  return <svg viewBox={viewBox} className="poster" strokeLinejoin="round" strokeLinecap="round">
    <defs>
      <g id="lettering" textAnchor="middle">
        <text x="515" y="146" fontSize="127" fontFamily="var(--dp-display)" fontWeight="700" letterSpacing="-3">
          {Array.from('Doodlepop', (letter,i) => <tspan key={i}
            fill={`var(--dp-${colors[i]})`} rotate={String([-9,3,-4,-3,4,-5,-4,5,9][i])}
            dy={[8,-12,-5,-5,-4,0,2,6,6][i]}>{letter}</tspan>)}
        </text>
      </g>
      <path id="pop" d="M-80-11-97-56-52-52-37-93-6-65 29-98 41-55 94-66 79-22 115-2 75 22 90 65 42 56 18 94-8 62-51 89-56 48-106 46-82 10-118-15Z"/>
    </defs>
    <path className="ground" fill={paper} stroke={ink} strokeWidth="4" d="M-8 351Q55 327 83 388Q157 347 190 415Q227 393 259 421Q374 420 585 416Q752 413 875 426Q933 379 997 412Q1022 360 1099 391Q1126 315 1206 332V602H-8Z"/>
    <g fill="none" stroke={ink} strokeWidth="5">
      <path d="M135 125l-24 3m28-25L101 84m44-6L128 57" />
      <path d="M290 207q-20-6-46 8t-46-3q-7-14 12-16t-11 27q-15 12-51 11m21-16-24 16 23 16" strokeWidth="4"/>
      <path d="M895 225q19-15 48 3t40 8m-14-12 18 11-11 13" strokeWidth="4"/>
      <path d="M1107 261l16 1m-18-17 25-13m-40 0 8-13"/>
    </g>
    <Spark x={67} y={182} r={26} fill="var(--dp-lemon)"/>
    <Spark x={298} y={38} r={15} />
    <Spark x={1118} y={58} r={16}/>
    <Spark x={1140} y={144} r={25} fill="var(--dp-lemon)"/>
    <Spark x={211} y={438} r={18} fill="var(--dp-pink)"/>
    <Spark x={897} y={348} r={20} fill="var(--dp-lemon)"/>
    <Spark x={44} y={230} r={12}/>
    <Spark x={1116} y={418} r={15} fill="var(--dp-mint)"/>
    <Spark x={103} y={438} r={14} fill="var(--dp-sky)"/>
    <use href="#lettering" stroke={ink} strokeWidth="31" x="3" y="10"/>
    <use href="#lettering" stroke={ink} strokeWidth="30"/>
    <use href="#lettering" stroke="white" strokeWidth="24"/>
    <use href="#lettering" stroke={ink} strokeWidth="13" paintOrder="stroke"/>
    <g transform="translate(996 114) rotate(12) scale(.89)">
      <use href="#pop" x="5" y="7" fill={ink} stroke={ink} strokeWidth="5" />
      <use href="#pop" fill="var(--dp-lemon)" stroke={ink} strokeWidth="5" />
      <text fontSize="77" fontWeight="700" fontFamily="var(--dp-display)" textAnchor="middle" y="26" fill={ink}>UI</text>
    </g>
    <text x="600" y="229" fontSize="35" fontWeight="1000" textAnchor="middle" fill={ink}>Hand-drawn React components</text>
  </svg>
}

function Cover() {
  const Click = demos.button.View
  const Sound = demos.switch.View
  return <section data-image="doodlepop" className="cover">
    <Wordmark/>
    <Parade/>
    <div className="cover-click"><Click/></div>
    <div className="cover-switch"><Sound/></div>
  </section>
}

function Social() {
  const Click = demos.button.View
  const Sound = demos.switch.View
  return <section data-image="social-preview" data-scale="css" className="cover social">
    <Wordmark viewBox="0 -42 1200 600"/>
    <Parade/>
    <div className="cover-click"><Click/></div>
    <div className="cover-switch"><Sound/></div>
  </section>
}

const links = [
  ['start','Get started',Rocket,'lemon'],
  ['components','Components',Shapes,'pink'],
  ['colors','Colors',Palette,'mint'],
  ['examples','Examples',PanelsTopLeft,'sky'],
  ['contribute','Contribute',Heart,'lilac'],
] as const

function Samples() {
  return <div data-image="components" className="sample-sheet">
    {['avatar','slider','badge','number-field','bottom-nav','checkbox'].map(slug => {
      const {View,paint} = demos[slug]
      return <article key={slug} className={'sample '+(slug==='bottom-nav'?'purple':paint)}>
        <div className="sample-top"><h2>{slug.replace('-', ' ')}</h2><CodeXml strokeWidth={2.6} size={25}/></div>
        <div className="live"><View/></div>
      </article>
    })}
  </div>
}

function PaletteStrip() {
  const style = getComputedStyle(document.documentElement)
  return <div data-image="palette" className="paints">
    {tones.map((tone,i) => {
      const color = style.getPropertyValue('--dp-'+tone).trim()
      return <div key={tone} className="paint" style={{background:color,color:tone==='ink'?paper:ink}}>
        <svg viewBox="0 0 90 60" width="90" stroke="currentColor" fill="none" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
          <g transform={`rotate(${i%2 ? 9:-8} 45 30)`}>
            <path d={i===3?'M24 28q6-12 12 0':i===6?'M22 21l10 5-10 3':'M29 16v12'} strokeWidth={i===3||i===6?5:9}/>
            <path d={i===1||i===5?'M66 19l-11 6 11 3':i===3?'M54 28q6-12 12 0':'M61 16v12'} strokeWidth={i%2&&i<7?5:9}/>
            <path d={['M26 38q20 19 39-2','M32 39q13 12 25-1','M27 39q10 14 18 2 11 11 18-3','M34 39q10 9 22 0','M32 39q19-12 27 2','M26 38q19 11 37 0','M33 38q13 16 24 0','M26 39q20 18 38-1'][i]}/>
          </g>
        </svg>
        <strong>{tone}</strong>
        <span>{color.toUpperCase()}</span>
      </div>
    })}
  </div>
}

function Playground() {
  const button = catalog.find(entry => entry.slug === 'button')!
  return <section data-image="playground" className="try-it">
    <Customize entry={button} snippet={code=><pre>{code.split('\n\n').at(-1)?.replace(/>([^<]+)<\//, '>\n  $1\n</')}</pre>}/>
    <svg className="pointer" viewBox="0 0 50 54" stroke={ink} strokeWidth="4" strokeLinejoin="round">
      <path fill={ink} d="M6 6l10 39 8-11 11 15 8-6-12-15 14-4Z" transform="translate(2 2)" />
      <path fill="white" d="M6 6l10 39 8-11 11 15 8-6-12-15 14-4Z" />
    </svg>
  </section>
}

function Screens() {
  return <section data-image="screens" className="screens">
    <svg className="scribbles" viewBox="0 0 1200 584" stroke={ink} strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <text x="100" y="63" stroke="none" fill={ink} transform="rotate(-5 100 63)">Dashboard</text>
      <path d="M86 38Q38 25 53 67m-13-9 13 10 9-17M293 49q42-14 71 3" />
      <text x="645" y="540" stroke="none" fill={ink} transform="rotate(4 645 540)">Login</text>
      <path d="M746 532q71 35 100-28m-17 3 19-5-1 20M34 511l20-13M59 528l12-18"/>
      <Spark x={815} y={41} r={23} fill="var(--dp-lemon)"/>
      <Spark x={124} y={535} r={21}/>
      <Spark x={171} y={509} r={12} fill="var(--dp-lemon)"/>
      <Spark x={562} y={533} r={14}/>
    </svg>
    <Dashboard/>
    <Login/>
  </section>
}

function Invite() {
  return <section data-image="welcome" className="invite">
    <LoveLetter/>
    <div>Pull requests welcome!</div>
    <Sticker index={3}/>
  </section>
}

createRoot(document.getElementById('root')!).render(<>
  <Cover/>
  <Social/>
  {links.map(([name,text,Icon,tone])=>
    <div data-image={'link-'+name} className="jump" key={name}>
      <Button shape="pill" tone={tone}><Icon strokeWidth={2.5} size={19}/>{text}</Button>
    </div>
  )}
  <Playground/>
  <Samples/>
  <PaletteStrip/>
  <Screens/>
  <Invite/>
</>)

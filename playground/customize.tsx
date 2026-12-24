import { cloneElement, useState, type ReactElement } from 'react'
import { RotateCcw } from 'lucide-react'
import { Button, Switch } from '@doodlepop-ui/react'
import type catalog from '../packages/mcp/catalog.json'
import { previews } from '../dist/previews'

type Entry = typeof catalog[number]
type Option = string | number | boolean | null
const colors = ['lemon','pink','mint','sky','lilac','peach','paper','ink']
const options: Record<string, Option[]> = {
  tone: colors, shape: ['round','pill','square'], lines: [1,3,5], portrait: ['cat','rabbit','frog','bear'],
  size: ['sm','md','lg'], align: ['start','center','end'], variant: ['solid','ghost'], orientation: ['vertical','horizontal'],
  labelVisibility: ['auto','always','selected','hidden'], side: ['top','right','bottom','left'],
  visibleCount: [3,5,7], delay:[0,200,500], value: [0,40,72,100,null],
}
const flags = ['disabled','readOnly','indeterminate','hideLabel','hideValue','multiple','keepMounted','required','extended','selected','chevron','loading','decimal']

function codeFor(example:string, changes:Record<string,Option>) {
  let result = example
  for (const [key,value] of Object.entries(changes)) {
    const attribute = key + '=' + (typeof value === 'string' ? JSON.stringify(value) : '{' + value + '}')
    const existing = new RegExp(' ' + key + '(?:=(?:"[^"]*"|[{][^}]*[}]))?(?=[ />])')
    if (existing.test(result)) result = result.replace(existing, ' ' + attribute)
    else result = result.replace(/^<\w+/, tag=>tag+' '+attribute)
  }
  return result
}

export function codeSample(entry:Entry, usage = entry.usage, example = entry.example) {
  return [usage, entry.setup, example].filter(Boolean).join('\n\n')
}

export function Customize({entry, snippet}:{entry:Entry; snippet:(text:string)=>ReactElement}) {
  const [changes,setChanges] = useState<Record<string,Option>>({})
  const [revision,reset] = useState(0)
  const sample:ReactElement<Record<string,Option>> = previews[entry.slug as keyof typeof previews]
  const props = entry.props
  const has = (name:string)=>props.some(prop=>prop.name===name)
  const set = (key:string, value:Option)=>setChanges(current=>({...current,[key]:value}))
  const selected = (key:string)=>{
    if (Object.hasOwn(changes,key)) return changes[key]
    const fallback = props.find(p=>p.name===key)?.default.replaceAll("'",'')
    return sample.props[key] ?? fallback
  }
  const groups = Object.entries(options).filter(([key])=>has(key) && (key!=='value' || entry.slug==='progress'))
  if (entry.slug==='empty-state') groups.push(['description',['No unread messages.', 'Try another filter.']])
  if (entry.slug==='dialog' || entry.slug==='drawer') groups.push(['width',['280px','320px','400px']])
  if (has('error')) groups.push(['error',['','Required','Try again']])
  const { width, ...direct } = changes
  const applied = width ? { ...direct, style:{width,maxWidth:'100%'} } : direct
  const code = codeFor(entry.example,direct)
  const example = width ? code.replace(/^<\w+/,tag=>tag+' style={{ width: "'+width+'", maxWidth: "100%" }}') : code
  return <div className="tuner">
    <div className="stage">
      <div key={revision}>{cloneElement(sample as ReactElement<Record<string,unknown>>,applied)}</div>
    </div>
    <div className="knobs">
      {groups.map(([key,values])=>{
        let choices = values
        if (entry.slug==='avatar' && key==='size') choices=[40,56,80,112]
        if (entry.slug==='drawer' && key==='side') choices=['left','right','bottom']
        if (entry.slug==='toast' && key==='side') choices=['top','bottom']
        if (entry.slug==='skeleton' && key==='shape') choices=['text','block','circle']
        if (entry.slug==='list-row' && key==='align') choices=['start','center']
        if (entry.slug==='side-menu' && key==='labelVisibility') choices=[...values,'fit']
        return <div className="choice-row" key={key} role="group" aria-label={key}>
          <code>{key}</code>
          <div>{choices.map(option=>{
            const tone = key==='tone'
            const label = option===null ? 'Indeterminate' : String(option) || 'None'
            return <button type="button" key={label} aria-label={label} title={label}
              aria-pressed={String(selected(key))===String(option)} onClick={()=>set(key,option)}
              className={tone?'dot':''} style={tone?{background:'var(--dp-'+option+')'}:{}}>
              {tone?null:label}
            </button>
          })}</div>
        </div>
      })}
      <div className="flags">
        {flags.filter(has).map(key=><Switch key={key} size="sm" label={key} checked={String(selected(key))==='true'}
          onCheckedChange={checked=>set(key,checked)} />)}
        <Button size="sm" tone="paper" onClick={()=>{setChanges({});reset(n=>n+1)}}><RotateCcw size={15}/>Reset</Button>
      </div>
    </div>
    {snippet(codeSample(entry,entry.usage,example))}
  </div>
}

export function Properties({ entry }: { entry:Entry }) {
  return <div className="instructions">
    <p>{entry.target}</p>
    <table className="prop-list">
      <thead><tr><th>Prop · type</th><th>Default</th></tr></thead>
      <tbody>{entry.props.map(prop=><tr key={prop.name}>
        <th scope="row"><strong>{prop.name}</strong><code>{prop.type}</code></th>
        <td>{prop.required ? 'Required' : prop.default || '—'}</td>
      </tr>)}</tbody>
    </table>
    <p>Common native attributes and events are supported on the target above. See Types for the complete signature.</p>
  </div>
}

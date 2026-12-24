import { createRoot } from 'react-dom/client'
import { useRef, useState } from 'react'
import {
  Accordion, BottomNav, Button, Card, Checkbox, Dialog, Drawer, DropdownMenu, NumberField, Pagination,
  PasswordField, Progress, RadioGroup, SearchField, Select, SideMenu, Slider, Switch, Tabs, TextField,
} from '@doodlepop-ui/react'
import '@doodlepop-ui/react/styles.css'

const items = [{value:'a',label:'A',content:'Page A'}, {value:'b',label:'B',content:'Page B'}]
const firstDisabled = [{value:'a',label:'A',content:'Page A',disabled:true},items[1]!]
const empty: typeof items = []
const lists = { Both:items, FirstDisabled:firstDisabled, Disabled:items.map(i=>({...i,disabled:true})), Aonly:items.slice(0,1), Empty:empty }

function Fixture() {
  const [list,setList] = useState<typeof items>(firstDisabled)
  const [events,setEvents] = useState<string[]>([])
  const [count,setCount] = useState(8)
  const [clicks,setClicks] = useState(0)
  const theme = useRef<HTMLDivElement>(null)
  const initial = useRef<HTMLInputElement>(null)
  const search = useRef<HTMLInputElement>(null)
  const [open,setOpen] = useState(false)
  return <main style={{display:'grid', gap:24}}>
    <div className="samples">
      <Card tone="ink" style={{ display:'grid', gap:16 }}>
        <strong>Notifications</strong>
        <Switch label="Weekly digest" defaultChecked tone="pink" className="pink" rootProps={{className:'outside'}} />
        <TextField label="Email address" placeholder="you@example.com"/>
        <Checkbox label="Accept updates"/>
      </Card>
      <div style={{display:'grid',gap:32,alignContent:'start'}}>
        <Accordion items={[{value:'a',title:<span id="heading">Delivery details</span>,content:"Delivery in 3–5 working days."}]} />
        <Progress label="Upload" value={null} formatValue={value=>value===null?'Uploading…':String(value)}/>
      </div>
    </div>
    <section>
      {Object.entries(lists).map(([key,opt])=><button key={key} onClick={()=>setList(opt)}>{key}</button>)}
      <Tabs label="Tabs" items={list} listProps={{className:'test-list'}} tabProps={{className:'test-tab'}}
        panelProps={{className:'test-panel'}} onValueChange={v=>setEvents(e=>e.concat(v?.toUpperCase() ?? 'none'))} />
      <div id="events">{events.join(',')}</div>
      <BottomNav label="Mobile" items={list} style={{maxWidth:480}}/>
      <SideMenu label="Sidebar" items={list}/>
      <SideMenu label="Links" items={[{ label:'Link', value:'a', href:'#a' }]}
        renderLink={(_,props)=><a {...props} data-custom-link="yes"/>} />
      <Pagination count={count} defaultPage={7} visibleCount={5} />
      <button onClick={()=>setCount(count===8?2:8)}>Resize</button>
    </section>
    <section>
      <TextField className="custom" id="name" label="Name" aria-describedby="hint" error="Required"
        rootProps={{style:{maxWidth:420}}} inputProps={{autoComplete:'name',className:'field-slot'}}/>
      <PasswordField id="pass" label="Password" error="Try again" aria-describedby="hint"/>
      <p id="hint">Hint text</p>
      <form>
        <SearchField label="Search" ref={search} name="search" defaultValue="initial" autoComplete="off"/>
        <TextField label="Other" name="other" defaultValue="initial"/>
        <button type="reset">Reset</button>
        <button type="button" onClick={()=>search.current?.focus()}>Find</button>
      </form>
      <Slider label="Speed" size="sm" tone="mint" defaultValue={5} formatValue={v=>v+' km/h'}/>
      <RadioGroup orientation="horizontal" label="Choice" items={items}/>
      <NumberField label="Quantity" incrementLabel="Add one" decrementLabel="Remove one" defaultValue={5} required/>
    </section>
    <div ref={theme} id="scope" style={{'--dp-ink':'#008080','--dp-paper':'#ffaa33','--dp-line':'6px','--dp-shadow':'10px'} as React.CSSProperties}>
      <Button id="scopebtn">Local</Button>
      <Dialog title="Details" trigger={<Button id="show">Open</Button>} initialFocus={initial}
        portalContainer={theme} backdropProps={{className:'test-backdrop'}} popupProps={{className:'test-dialog'}}>
        <TextField label="Focused" ref={initial} />
      </Dialog>
      <Drawer title="Bag" trigger={<Button>Bag</Button>} style={{width:280}}>Two books</Drawer>
      <Select label="Select" items={items} aria-describedby="hint" data-testid="status" onClick={()=>setClicks(n=>n+1)}
        className="outside" triggerProps={{className:'trigger',onClick:()=>setClicks(n=>n+1)}}
        popupProps={{className:'options'}} portalContainer={theme} />
      <output id="clicks">{clicks}</output>
      <DropdownMenu trigger={<Button>Actions</Button>} open={open} onOpenChange={setOpen}
        popupProps={{className:'test-menu'}} items={items}/>
      <output id="open">{String(open)}</output>
    </div>
  </main>
}

createRoot(document.getElementById('root')!).render(<Fixture/>)

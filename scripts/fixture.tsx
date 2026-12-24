import { createRoot } from 'react-dom/client'
import { useRef, useState, type CSSProperties } from 'react'
import {
  Accordion, Band, BottomNav, Button, Card, Checkbox, DateField, Dialog, Drawer, DropdownMenu, Fab, FieldRow, IconButton,
  Keypad, ListRow,
  NumberField, Pagination, PasswordField, Progress, RadioGroup, SearchField, SegmentedControl, Select, SideMenu, Skeleton, Slider,
  SortableList, Spinner, Stepper, Switch, Table, Tabs, TextArea, TextField, ToastProvider, useToast,
} from '@doodlepop-ui/react'
import '@doodlepop-ui/react/styles.css'

const items = [{value:'a',label:'A',content:'Page A'}, {value:'b',label:'B',content:'Page B'}]
const firstDisabled = [{value:'a',label:'A',content:'Page A',disabled:true},items[1]!]
const empty: typeof items = []
const lists = { Both:items, FirstDisabled:firstDisabled, Disabled:items.map(i=>({...i,disabled:true})), Aonly:items.slice(0,1), Empty:empty }

function ToastControls({log}:{log:(event:string)=>void}) {
  const toast = useToast()
  const upload = ()=>toast.add({id:'upload',title:'Uploading',description:'2 files',icon:<svg id="toast-icon" width="24" height="24"/>,tone:'sky',timeout:0,onClose:()=>log('closed')})
  return <div>
    <button onClick={upload}>Upload</button>
    <button onClick={()=>toast.update('upload',{title:'Uploaded',action:{label:'Undo',onClick:()=>log('undo')}})}>Finish</button>
    <button onClick={()=>toast.add({title:'Brief',timeout:200})}>Brief</button>
    <button onClick={()=>toast.add({title:'Offline',priority:'high',tone:'ink',timeout:0})}>Urgent</button>
    <button onClick={()=>toast.close()}>Clear toasts</button>
  </div>
}

function Additions() {
  const [log,setLog] = useState<string[]>([])
  const [options,setOptions] = useState(items)
  const viewport = useRef<HTMLDivElement>(null)
  const row = useRef<HTMLElement>(null)
  const add = (event:string)=>setLog(previous=>previous.concat(event))
  return <section id="additions">
    <ToastProvider ref={viewport} className="test-toasts" side="top" align="end" closeLabel="Hide">
      <ToastControls log={add}/>
      <Dialog title="Share" trigger={<Button>Share</Button>}><ToastControls log={add}/></Dialog>
    </ToastProvider>
    <SegmentedControl label="View" items={options.map(i=>({...i,icon:<svg width="20" height="20"/>}))} hideLabels onValueChange={v=>add('view '+v)} className="test-segments"/>
    <button onClick={()=>setOptions(items.slice(1))}>Drop A</button>
    <SegmentedControl label="Controlled view" items={items} value="a" tone="ink"/>
    <div>
      <ListRow title="Static" trailing={<Switch label="Row switch" hideLabel/>} data-testid="static-row"/>
      <ListRow title="Link" description="Opens a page" href="#row" ref={row} className="test-row" chevron/>
      <ListRow title="Unavailable" href="#nowhere" disabled/>
      <Dialog title="Row details" trigger={<ListRow title="Details" selected tone="mint"/>}>Row content</Dialog>
    </div>
    <form id="dates" onSubmit={e=>e.preventDefault()}>
      <DateField label="Due" name="due" id="due" defaultValue="2027-01-15" min="2027-01-01" error="Pick a weekday"
        aria-describedby="hint" onValueChange={v=>add('due '+v)}/>
      <TextArea label="Note" name="note" id="note" rows={2} defaultValue="First" error="Too short" className="custom-area"
        aria-describedby="hint" inputProps={{className:'area-slot'}} onValueChange={v=>add('note '+v.length)}/>
      <TextArea label="Locked" disabled value="Fixed"/>
      <button type="reset">Reset fields</button>
    </form>
    <IconButton label="Edit" size="sm" onClick={()=>add('edit')}>+</IconButton>
    <Fab label="Compose" fixed onClick={()=>add('compose')}>+</Fab>
    <Fab label="New sketch" extended size="sm">+</Fab>
    <output id="log">{log.join(',')}</output>
  </section>
}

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
    <section>
      <Card id="painted" tone="lemon"><TextField label="On paint"/></Card>
      <div id="fixed-light" style={{colorScheme:'light'}}><TextField label="Fixed light"/></div>
      <div id="recolored" style={{'--dp-on-paper':'#008080','--dp-shadow-color':'#010203'} as React.CSSProperties}>
        <TextField label="Recolored"/><Button>Paint</Button>
      </div>
      <div id="swapped" style={{'--dp-ink':'#f5f1e6','--dp-paper':'#303030'} as React.CSSProperties}><TextField label="Swapped"/></div>
    </section>
    <Additions/>
  </main>
}

const icon = <svg width="20" height="20"/>
const places = ['Home','Entries','Budgets','Calendar','Settings'].map(label=>({value:label.toLowerCase(),label,icon}))
const shops = [{value:'bakery',label:'Bakery',tone:'pink' as const,icon},{value:'market',label:'Market',tone:'mint' as const}]
const chores = ['Draw','Color','Cut'].map(label=>({value:label.toLowerCase(),label}))
const months = ['May','June','July']

function More() {
  const [log,setLog] = useState<string[]>([])
  const [error,setError] = useState('')
  const [busy,setBusy] = useState(false)
  const [month,setMonth] = useState(1)
  const [rail,setRail] = useState(72)
  const [amount,setAmount] = useState('')
  const add = (event:string)=>setLog(previous=>previous.concat(event))
  return <main id="more" style={{display:'grid',gap:24,padding:16}}>
    <BottomNav label="Phone" items={places} value="settings" style={{maxWidth:358}}/>
    <div style={{width:320}}>
      <SegmentedControl label="Range" style={{width:'100%'}} items={['Weekly','Monthly','Yearly','All time'].map(label=>({value:label,label}))}/>
    </div>
    <div style={{display:'grid',width:rail}}><SideMenu label="Rail" items={places} labelVisibility="fit"/></div>
    <button onClick={()=>setRail(240)}>Widen</button>
    <FieldRow icon={icon} tone="sky" className="test-stamp">
      <Select label="Shop" hideLabel={false} name="shop" items={shops} defaultValue="bakery" error={error} icon={<i id="shop-icon"/>}
        aria-describedby="more-hint" onValueChange={value=>setError(value==='market'?'Closed today':'')}/>
    </FieldRow>
    <p id="more-hint">Pick a shop</p>
    <NumberField label="Boxes" hideLabel={false} defaultValue={2} error="Too many"/>
    <div>
      <Button loading={busy} onClick={()=>{ setBusy(true); add('save') }}>Save</Button>
      <button onClick={()=>setBusy(false)}>Finish saving</button>
      <IconButton label="Quiet" variant="ghost" tone="mint">+</IconButton>
      <Fab label="New entry" extended="md" fixed style={{'--dp-fab-bottom':'88px','--dp-fab-side':'40px'} as CSSProperties}>+</Fab>
    </div>
    <div>
      <ListRow title="Bare" description="" trailing="" leading={false}/>
      <ListRow title="Tall" align="start" className="test-tall" style={{'--dp-divider':'#008080'} as CSSProperties}/>
    </div>
    <Stepper label="Month" onPrevious={month>0 ? ()=>setMonth(month-1) : undefined}
      onNext={month<2 ? ()=>setMonth(month+1) : undefined}>{months[month]}</Stepper>
    <SortableList label="Chores" items={chores} onValueChange={order=>add(order.join(' '))}/>
    <SortableList label="Fixed" items={chores} value={['cut']}/>
    <output id="amount">{amount}</output>
    <Keypad label="Whole" value={amount} onValueChange={setAmount}/>
    <Keypad label="Cents" decimal onValueChange={value=>add('cents '+value)}/>
    <Table label="Sales" rows={[8,1111]} rowKey={row=>row} columns={[
      {key:'name',header:'Sticker',cell:(_,index)=>'No. '+(index+1),footer:'Total'},
      {key:'sold',header:'Sold',align:'end',cell:row=>row,footer:1119},
    ]}/>
    <Spinner label="Fetching"/><Skeleton lines={3} className="test-bones"/>
    <Drawer title="Receipt" tone="mint" className="test-receipt" trigger={<Button>Receipt</Button>}>
      <Band className="test-band">Total</Band>
      <Dialog title="Remove it?" tone="pink" trigger={<Button>Remove</Button>} popupProps={{className:'test-remove','data-dp-tone':'peach'}}
        initialFocus={()=>document.getElementById('keep')}><button>First</button><button id="keep">Keep</button></Dialog>
    </Drawer>
    <output id="log">{log.join(',')}</output>
  </main>
}

function App() {
  const [more,setMore] = useState(false)
  if (more) return <More/>
  return <><Fixture/><button onClick={()=>setMore(true)}>More components</button></>
}

createRoot(document.getElementById('root')!).render(<App/>)

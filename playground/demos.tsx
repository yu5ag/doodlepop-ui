import { useState, type CSSProperties, type ComponentType } from 'react'
import { BookmarkCheck, House, Inbox, Menu, MoreHorizontal, Send, ShoppingBag, User, Users } from 'lucide-react'
import { BottomNav, Drawer, DropdownMenu, EmptyState, Pagination, PasswordField, SearchField, SideMenu, StatCard } from '@doodlepop-ui/react'
import { Band, FieldRow, Keypad, Skeleton, SortableList, Spinner, Stepper, Table } from '@doodlepop-ui/react'
import { DateField, Fab, IconButton, ListRow, SegmentedControl, TextArea, ToastProvider, useToast } from '@doodlepop-ui/react'
import { CalendarDays, Columns3, List, Pencil, Share2, Trash2 } from 'lucide-react'
import { AtSign, Bell, Bold, Bookmark, Check, CircleCheck, Heart, Italic, Plus, Sparkle, Star, Underline, X, Zap } from 'lucide-react'
import { Accordion, Alert, Avatar, Badge, Button, Card, Checkbox, Dialog, NumberField, Progress, RadioGroup, Select, Slider, Switch, Tabs, TextField, Toggle, Tooltip } from '@doodlepop-ui/react'

function ButtonDemo() {
  const [taps, setTaps] = useState(0)
  return <div className="click-demo">
    <Button className="click-me" size="lg" tone="paper" shape="pill" onClick={() => setTaps(taps + 1)}>
      <span aria-live="polite">{taps ? ['Again!', 'Yay!', 'Boom!', 'Pop!'][taps % 4] : 'Click me!'}</span>
    </Button>
    <svg className="click-lines" viewBox="0 0 46 40" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="4.3" strokeLinecap="round">
      <path d="M3 29l15 4M14 11l13 11M34 3l3 12" />
    </svg>
    <svg className="cursor" viewBox="0 0 50 54" aria-hidden="true" fill="var(--dp-ink)" stroke="var(--dp-ink)" strokeWidth="3.4" strokeLinejoin="round">
      <path d="M6 6l10 39 8-11 11 15 8-6-12-15 14-4Z" transform="translate(2 2)" />
      <path fill="#fff" d="M6 6l10 39 8-11 11 15 8-6-12-15 14-4Z" />
    </svg>
    {taps>0 && <div className="pop" key={taps} aria-hidden="true">
      {Array.from({length:12},(_,i)=><i key={i} style={{'--angle':i*30+'deg'} as CSSProperties} />)}
    </div>}
  </div>
}

export function Friends() {
  const [count, setCount] = useState(3)
  return <div className="avatars">
    {['Mochi','Mimi','Pip','Bean'].slice(0,count).map((name,i)=>
      <Avatar name={name} key={name} tone={(['sky','pink','lemon','mint'] as const)[i]} size={68} portrait={(['cat','rabbit','frog','bear'] as const)[i]} />
    )}
    <Button shape="square" aria-label={count===3?'Add Bean':'Remove Bean'} className="add-friend"
      tone="paper" onClick={()=>setCount(count===3?4:3)}>
      {count===3?<Plus/>:<X/>}
    </Button>
  </div>
}

function Checks() {
  return <div className="checklist">
    <Checkbox label="Sketch ideas" defaultChecked />
    <Checkbox label="Make it pop" />
  </div>
}

function Reminder() {
  const [on,setOn]=useState(false)
  const label=on?'Mute alerts':'Enable alerts'
  return <Tooltip content={label}>
    <Button tone={on?'mint':'lilac'} aria-label={label} onClick={()=>setOn(!on)}>
      <Bell size={20}/> {label}
    </Button>
  </Tooltip>
}

function Note() {
  const [open,setOpen] = useState(false)
  return <Dialog open={open} onOpenChange={setOpen} title="See you later?"
    description="You can pick up right where you left off." trigger={<Button tone="paper">Open dialog</Button>}>
    <Button onClick={()=>setOpen(false)}>Got it</Button>
  </Dialog>
}

function Upload() {
  const [value, setValue] = useState(64)
  return <div className="progress-demo">
    <Progress label={value===100?'Uploaded!':'Upload'} value={value} />
    <Button size="sm" tone="paper" onClick={()=>setValue(value===100?0:Math.min(value+12,100))}>
      {value===100?'Reset':'+12%'}
    </Button>
  </div>
}

function Notice() {
  const [saved,setSaved]=useState(true)
  if (!saved) return <Button tone="paper" onClick={()=>setSaved(true)}>Show alert</Button>
  return <Alert tone="mint"><CircleCheck/> Changes saved!
    <button className="plain" aria-label="Dismiss" onClick={()=>setSaved(false)}><X size={20}/></button>
  </Alert>
}

function MiniCard() {
  const [liked,setLiked]=useState(false)
  return <Card className="mini">
    <Avatar name="Mochi" tone="lemon" size={44} portrait="cat"/>
    <span>Mochi</span>
    <Toggle label="Like Mochi" pressed={liked} onPressedChange={setLiked}>
      <Heart fill={liked?'currentColor':'none'}/>
    </Toggle>
  </Card>
}

export const flavors = [{label:'Strawberry',value:'berry',tone:'pink'}, {label:'Vanilla',value:'vanilla',tone:'lemon'}, {label:'Matcha',value:'matcha',tone:'mint'}] as const

const routes = [
  {value:'home',label:'Home',icon:<House/>},
  {value:'inbox',label:'Inbox',icon:<Inbox/>,badge:3},
  {value:'profile',label:'Profile',icon:<User/>},
]

function DrawerDemo() {
  const [current,setCurrent] = useState('home')
  const [open,setOpen] = useState(false)
  return <Drawer side="left" title="My space" open={open} onOpenChange={setOpen}
    trigger={<Button tone="paper"><Menu size={20}/> {routes.find(item=>item.value===current)?.label}</Button>}>
    <SideMenu label="My space" items={routes} value={current} onValueChange={v=>{setCurrent(v);setOpen(false)}}/>
  </Drawer>
}

function MenuDemo() {
  const [action,setAction] = useState('Options')
  return <DropdownMenu trigger={<Button tone="paper">{action} <MoreHorizontal/></Button>}
    items={[{value:'Saved',label:'Save',icon:<BookmarkCheck size={20}/>},{value:'Sent',label:'Send',icon:<Send size={20}/>}]} onSelect={setAction}/>
}

function SaveSketch() {
  const toast = useToast()
  const [deleted,setDeleted] = useState(false)
  function remove() {
    setDeleted(true)
    toast.add({title:'Sketch deleted',tone:'pink',icon:<Trash2 size={22}/>,action:{label:'Undo',onClick:()=>setDeleted(false)}})
  }
  return <div className="row">
    <Button tone="mint" onClick={()=>toast.add({title:'Sketch saved!',description:'Find it in your gallery.',icon:<CircleCheck/>})}>Save</Button>
    <Button tone="paper" disabled={deleted} onClick={remove}>Delete</Button>
  </div>
}

const friends = [
  {name:'Mimi',portrait:'rabbit',tone:'pink',note:'Loved your sticker'},
  {name:'Pip',portrait:'frog',tone:'lemon',note:'Sent a new sketch'},
] as const

function Rows() {
  const [selected,setSelected] = useState('Mimi')
  return <Card className="row-list">
    {friends.map(({name,portrait,tone,note})=><ListRow key={name} title={name} description={note} chevron
      leading={<Avatar name={name} portrait={portrait} tone={tone} size={40}/>}
      selected={selected===name} onClick={()=>setSelected(name)}/>)}
  </Card>
}

const months = ['November 2026','December 2026','January 2027']

function MonthStepper() {
  const [month,setMonth] = useState(1)
  return <Stepper label="Month" previousLabel="Previous month" nextLabel="Next month"
    onPrevious={month>0 ? ()=>setMonth(month-1) : undefined}
    onNext={month<months.length-1 ? ()=>setMonth(month+1) : undefined}>{months[month]}</Stepper>
}

function AmountKeys() {
  const [amount,setAmount] = useState('48')
  return <div className="amount">
    <output aria-live="polite">${Number(amount).toLocaleString('en-US')}</output>
    <Keypad label="Amount" value={amount} onValueChange={next=>setAmount(next.slice(0,7))}/>
  </div>
}

const sales = [{name:'Sunny Daisy',sold:128,total:1024},{name:'Planet Pop',sold:64,total:384}]
const usd = (value:number)=>'$'+value.toLocaleString('en-US')

export const demos: Record<string, {group:string; paint:string; View:ComponentType}> = {
  button: {group:'Actions',paint:'butter',View:ButtonDemo},
  switch: {group:'Inputs',paint:'purple',View:()=> <Switch label="Sound" defaultChecked hideLabel size="lg" />},
  avatar: {group:'Display',paint:'rose',View:Friends},
  slider: {group:'Inputs',paint:'green',View:()=> <Slider label="Volume" defaultValue={65} />},
  badge: {group:'Display',paint:'blue',View:()=> <div className="stickers">
    <Badge tone="lemon"><Sparkle fill="currentColor" size={16}/>New</Badge>
    <Badge tone="pink"><Zap fill="currentColor" size={17}/>Hot</Badge>
    <Badge tone="paper"><Star fill="var(--dp-lemon)" size={18}/>Pro</Badge>
  </div>},
  checkbox: {group:'Inputs',paint:'orange',View:Checks},
  'text-field': {group:'Inputs',paint:'rose',View:()=> <TextField label="Email" type="email" icon={<AtSign size={20}/>} placeholder="you@example.com" />},
  'number-field': {group:'Inputs',paint:'butter',View:()=> <NumberField label="Copies" min={0} max={99} defaultValue={3}/>},
  select: {group:'Inputs',paint:'green',View:()=> <Select items={flavors} label="Flavor" hideLabel={false} defaultValue="berry"/>},
  toggle: {group:'Actions',paint:'blue',View:()=> <div className="row">
    <Toggle label="Bold" defaultPressed><Bold/></Toggle><Toggle label="Italic" tone="lemon"><Italic/></Toggle>
    <Toggle label="Underline" tone="mint"><Underline/></Toggle>
  </div>},
  progress: {group:'Feedback',paint:'orange',View:Upload},
  'radio-group': {group:'Inputs',paint:'purple',View:()=> <RadioGroup label="Size" defaultValue="small"
    items={[{value:'small',label:'Small'},{value:'large',label:'Large'}]}/>},
  dialog: {group:'Feedback',paint:'green',View:Note},
  tabs: {group:'Layout',paint:'rose',View:()=> <Tabs label="Collection" items={[
    {value:'stars',label:'Stars',content:<span className="row"><Star/>12 stars</span>},
    {value:'saved',label:'Saved',content:<span className="row"><Bookmark/>8 saved</span>}
  ]}/>},
  tooltip: {group:'Feedback',paint:'butter',View:Reminder},
  alert: {group:'Feedback',paint:'purple',View:Notice},
  accordion: {group:'Layout',paint:'orange',View:()=> <Accordion items={[
    {value:'a',title:'Which framework?',content:'React 19 and Base UI.'},
    {value:'b',title:'How do I theme it?',content:'Override the --dp-* variables in your stylesheet.'}
  ]}/>},
  card: {group:'Layout',paint:'blue',View:MiniCard},
  'bottom-nav': {group:'Navigation',paint:'orange',View:()=> <BottomNav label="Mobile" items={routes}/>},
  'side-menu': {group:'Navigation',paint:'green',View:()=> <SideMenu label="Sidebar" items={routes}/>},
  drawer: {group:'Navigation',paint:'butter',View:DrawerDemo},
  'dropdown-menu': {group:'Navigation',paint:'rose',View:MenuDemo},
  pagination: {group:'Navigation',paint:'purple',View:()=> <Pagination count={9} defaultPage={2}/>},
  'search-field': {group:'Inputs',paint:'orange',View:()=> <SearchField label="Search orders"/>},
  'password-field': {group:'Inputs',paint:'butter',View:()=> <PasswordField label="Password" autoComplete="off" defaultValue="sticker"/>},
  'stat-card': {group:'Display',paint:'blue',View:()=> <StatCard icon={<Users size={20}/>} label="Members" value="1,248" tone="mint" detail="+16% this month"/>},
  'empty-state': {group:'Feedback',paint:'green',View:()=> <EmptyState title="Your bag is empty" icon={<ShoppingBag size={36}/>}/>},
  toast: {group:'Feedback',paint:'purple',View:()=> <ToastProvider><SaveSketch/></ToastProvider>},
  'segmented-control': {group:'Inputs',paint:'orange',View:()=> <SegmentedControl label="View" items={[
    {value:'list',label:'List',icon:<List size={20}/>},
    {value:'board',label:'Board',icon:<Columns3 size={20}/>},
  ]}/>},
  'list-row': {group:'Display',paint:'rose',View:Rows},
  'date-field': {group:'Inputs',paint:'green',View:()=> <DateField label="Party date" icon={<CalendarDays size={20}/>} defaultValue="2027-01-15"/>},
  'text-area': {group:'Inputs',paint:'butter',View:()=> <TextArea label="Note" placeholder="Write a little note"/>},
  'icon-button': {group:'Actions',paint:'blue',View:()=> <div className="row">
    <IconButton label="Edit sketch"><Pencil size={22}/></IconButton>
    <IconButton label="Share sketch" tone="mint"><Share2 size={22}/></IconButton>
    <IconButton label="Schedule sketch" variant="ghost"><CalendarDays size={22}/></IconButton>
  </div>},
  spinner: {group:'Feedback',paint:'rose',View:()=> <div className="row">
    <Spinner size="sm" label="" tone="lemon"/><Spinner label="Loading sketches"/><Spinner size="lg" label="" tone="mint"/>
  </div>},
  skeleton: {group:'Feedback',paint:'blue',View:()=> <Card className="loading-row">
    <Skeleton shape="circle"/><Skeleton lines={2}/>
  </Card>},
  stepper: {group:'Navigation',paint:'butter',View:MonthStepper},
  table: {group:'Display',paint:'green',View:()=> <Table label="Sticker sales" hideLabel rows={sales} rowKey={row=>row.name} columns={[
    {key:'name',header:'Sticker',cell:row=>row.name,footer:'Total'},
    {key:'sold',header:'Sold',align:'end',cell:row=>row.sold,footer:192},
    {key:'total',header:'Sales',align:'end',cell:row=>usd(row.total),footer:usd(1408)},
  ]}/>},
  'sortable-list': {group:'Inputs',paint:'purple',View:()=> <SortableList label="Chores" items={[
    {value:'draw',label:'Draw'},{value:'color',label:'Color'},{value:'cut',label:'Cut out'},
  ]}/>},
  keypad: {group:'Inputs',paint:'rose',View:AmountKeys},
  band: {group:'Layout',paint:'butter',View:()=> <Card className="banded">
    <Band tone="mint"><strong>$1,248</strong></Band>
    <span>Saved this year</span>
  </Card>},
  'field-row': {group:'Layout',paint:'purple',View:()=> <Card className="stamped">
    <FieldRow icon={<ShoppingBag size={22}/>} tone="pink"><TextField label="Shop" placeholder="Corner bakery"/></FieldRow>
  </Card>},
  fab: {group:'Actions',paint:'purple',View:()=> <Fab label="New sketch" extended><Plus size={26} strokeWidth={3}/></Fab>},
}

export function Picnic() {
  const [title, setTitle] = useState('Pack a picnic')
  const [tasks, setTasks] = useState(['Make sandwiches','Pick up fruit','Bring a blanket'])
  const [done,setDone] = useState([true,false,false])
  const [task,setTask] = useState('')
  const [sound,setSound] = useState(true)
  const [joined,setJoined] = useState(false)
  return <section className="examples">
    <Card tone="lemon" className="recipe">
      <Badge tone="paper">Checklist</Badge>
      <h2>{title || 'My list'}</h2>
      <Progress label="Ready to go" value={done.filter(Boolean).length} max={tasks.length} />
      <div className="checklist">
        {tasks.map((t,i)=><Checkbox key={i} label={t} checked={done[i]} onCheckedChange={value=>setDone(done.map((d,j)=>i===j?value:d))}/>)}
      </div>
      <form className="add-task" onSubmit={e=>{
        e.preventDefault()
        if (!task.trim()) return
        setTasks([...tasks,task.trim()])
        setDone([...done,false])
        setTask('')
      }}>
        <TextField label="New task" value={task} onValueChange={setTask} maxLength={64} placeholder="Bring lemonade"/>
        <Button type="submit" shape="square" disabled={!task.trim()} tone="mint" aria-label="Add task"><Plus/></Button>
      </form>
    </Card>
    <Card tone="lilac" className="recipe">
      <Badge tone="paper">Settings</Badge>
      <h2>Picnic club</h2>
      <Friends/>
      <TextField label="Checklist title" maxLength={36} value={title} onValueChange={setTitle}/>
      <Switch label="Sound" checked={sound} onCheckedChange={setSound} />
      <Slider label="Volume" defaultValue={60} disabled={!sound} />
      <Button tone={joined?'paper':'mint'} onClick={()=>setJoined(!joined)}>{joined?<><Check/>Joined</>:'Join the club'}</Button>
    </Card>
  </section>
}

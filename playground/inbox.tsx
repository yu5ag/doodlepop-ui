import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, Bell, BellOff, Ellipsis, MailOpen, Send } from 'lucide-react'
import { Avatar, Badge, Button, DropdownMenu, EmptyState, SearchField, TextField } from '@doodlepop-ui/react'
import { Sticker } from './art'

const contacts = [
  {name:'Mimi',portrait:'rabbit',tone:'pink', greeting:'How did the daisy stickers turn out?',reply:'I just got the first batch!',sticker:0},
  {name:'Pip',portrait:'frog',tone:'lemon',greeting:'Can we add a berry to the next drop?',reply:'Already on it!',sticker:2},
  {name:'Bean',portrait:'bear',tone:'sky',greeting:'Any plans for the weekend?',reply:'Ice cream at the park?',sticker:1},
] as const

export function Inbox() {
  const [selected,setSelected] = useState(0)
  const [reading,setReading] = useState(false)
  const [query,setQuery] = useState('')
  const [drafts,setDrafts] = useState(contacts.map(()=>''))
  const [messages,setMessages] = useState(contacts.map(():string[]=>[]))
  const [muted,setMuted] = useState(contacts.map(()=>false))
  const [unread,setUnread] = useState([false,true,true])
  const list = useRef<HTMLDivElement>(null)
  const current = contacts[selected]
  const draft = drafts[selected]
  const results = contacts.filter(c=>c.name.toLowerCase().includes(query.trim().toLowerCase()))
  useEffect(()=>{
    if (list.current) list.current.scrollTop = list.current.scrollHeight
  },[selected,messages,reading])
  function compose(text:string) {
    setDrafts(drafts.map((d,i)=>i===selected?text:d))
  }
  return <div className="screen inbox" data-reading={reading}>
    <aside>
      <div className="split">
        <h2>Inbox</h2>
        <Button aria-label="Mark all read" size="sm" shape="square" disabled={!unread.some(Boolean)}
          onClick={()=>setUnread(unread.map(()=>false))}><MailOpen size={20}/></Button>
      </div>
      <SearchField label="Find friends" value={query} onValueChange={setQuery}/>
      {results.map(c=>{
        const i = contacts.indexOf(c)
        return <button key={c.name} type="button" className="contact" aria-pressed={selected===i}
          onClick={()=>{setSelected(i);setReading(true);setUnread(unread.map((u,n)=>n===i?false:u))}}>
          <span aria-hidden="true"><Avatar name={c.name} portrait={c.portrait} tone={c.tone} size={48}/></span>
          <span>{c.name}<small>{messages[i].at(-1) ?? c.reply}</small></span>
          {unread[i] && <Badge tone="lemon">1</Badge>}
          {muted[i] && <BellOff size={16} aria-label="Muted"/>}
        </button>
      })}
      {!results.length && <EmptyState title="No friends found" action={<Button onClick={()=>setQuery('')}>Clear filter</Button>}/>}
    </aside>
    <section className="thread" aria-label={'Chat with '+current.name}>
      <div className="thread-top">
        <button type="button" className="plain thread-back" aria-label="Back to inbox" onClick={()=>setReading(false)}><ArrowLeft/></button>
        <Avatar name={current.name} portrait={current.portrait} tone={current.tone} size={40}/>
        <h3>{current.name}</h3>
        {muted[selected] && <BellOff aria-label="Muted" size={18}/>}
        <DropdownMenu trigger={<Button tone="paper" size="sm" shape="square" aria-label="Chat actions"><Ellipsis/></Button>}
          items={[muted[selected]?{value:'unmute',icon:<Bell/>,label:'Unmute chat'}:{value:'mute',icon:<BellOff/>,label:'Mute chat'}]}
          onSelect={v=>setMuted(muted.map((m,i)=>i===selected?v==='mute':m))}/>
      </div>
      <div role="log" aria-label="Messages" className="messages" ref={list} tabIndex={0}>
        <p>{current.greeting}</p>
        <p className="outgoing">{current.reply}</p>
        <Sticker index={current.sticker}/>
        {messages[selected].map((text,i)=><p className="outgoing" key={i}>{text}</p>)}
      </div>
      <form onSubmit={e=>{
        e.preventDefault()
        if (!draft.trim()) return
        setMessages(messages.map((lines,i)=>i===selected?[...lines,draft.trim()]:lines))
        compose('')
      }}>
        <TextField label="Message" value={draft} onValueChange={compose} placeholder="Write a message…" maxLength={500}/>
        <Button type="submit" shape="square" aria-label="Send message" disabled={!draft.trim()}><Send size={20}/></Button>
      </form>
    </section>
  </div>
}

import { useState } from 'react'
import { AtSign, ArrowRight, Check, LogOut, Mail } from 'lucide-react'
import { Alert, Avatar, Badge, Button, Card, PasswordField, Switch, TextField } from '@doodlepop-ui/react'
import { LoveLetter } from './art'

const demo = {email:'mochi@example.test',password:'doodlepop'}

export function Login() {
  const [email,setEmail] = useState(demo.email)
  const [password,setPassword] = useState(demo.password)
  const [error,setError] = useState(false)
  const [signedIn,setSignedIn] = useState(false)
  function reset() {
    setEmail(demo.email)
    setPassword(demo.password)
    setError(false)
    setSignedIn(false)
  }
  return <div className="screen login">
    <div className="mail-art"><LoveLetter/></div>
    <div className="login-body">
      {signedIn ? <div className="account-stack">
        <Avatar name="Mochi" portrait="cat" size={92} tone="pink"/>
        <h2>Hi, Mochi!</h2>
        <Alert tone="mint"><Check/>Signed in to the demo.</Alert>
        <Button shape="pill" tone="paper" onClick={reset}><LogOut size={20}/> Sign out</Button>
      </div> :
      <form className="account-stack" autoComplete="off" onSubmit={event=>{
        event.preventDefault()
        if (email!==demo.email || password!==demo.password) {
          setError(true)
          return
        }
        setSignedIn(true)
        setPassword('')
      }}>
        <Badge tone="pink">Demo account</Badge>
        <h2>Welcome back!</h2>
        <TextField label="Email" icon={<AtSign size={19}/>} type="email" required autoComplete="off"
          value={email} onValueChange={value=>{setError(false);setEmail(value)}}/>
        <PasswordField label="Password" autoComplete="off" required value={password}
          onValueChange={value=>{setError(false);setPassword(value)}} error={error?'Use the demo account to sign in.':undefined}/>
        <Button type="submit" shape="pill">Sign in <ArrowRight size={21}/></Button>
        <button type="button" className="plain reset-account" onClick={reset}>Reset demo credentials</button>
      </form>}
    </div>
  </div>
}

const portraits = ['cat','rabbit','frog','bear'] as const
const tones = ['lemon','pink','sky','mint'] as const
type Account = {name:string; bio:string; avatar:number; updates:boolean}
const initial:Account = {name:'Mochi',bio:'Illustrator & sticker maker',avatar:0,updates:true}

export function Profile() {
  const [saved,setSaved] = useState(initial)
  const [draft,setDraft] = useState(saved)
  const [confirmed,setConfirmed] = useState(false)
  function edit(change:Partial<Account>) {
    setDraft({...draft,...change})
    setConfirmed(false)
  }
  return <div className="screen profile">
    <Card tone="pink" className="profile-card">
      <Avatar name={draft.name||'Profile'} portrait={portraits[draft.avatar]} tone={tones[draft.avatar]} size={132}/>
      <h2>{draft.name||'Your name'}</h2>
      <p>{draft.bio}</p>
      <Badge tone="paper"><Mail size={16}/>{demo.email}</Badge>
    </Card>
    <form className="account-stack" onSubmit={event=>{
      event.preventDefault()
      const account = {...draft,name:draft.name.trim(),bio:draft.bio.trim()}
      setSaved(account)
      setDraft(account)
      setConfirmed(true)
    }}>
      <h2>Edit profile</h2>
      <div className="choose-avatar" role="group" aria-label="Choose portrait">
        {portraits.map((portrait,i)=>
          <button key={portrait} type="button" aria-pressed={draft.avatar===i} onClick={()=>edit({avatar:i})}>
            <Avatar name={portrait} portrait={portrait} tone={tones[i]} size={48}/>
            {draft.avatar===i && <Check size={18}/>}
          </button>)}
      </div>
      <TextField label="Display name" required value={draft.name} maxLength={28} onValueChange={name=>edit({name})}/>
      <TextField label="Bio" maxLength={72} value={draft.bio} onValueChange={bio=>edit({bio})}/>
      <Switch label="Email updates" checked={draft.updates} onCheckedChange={updates=>edit({updates})}/>
      <div className="row">
        <Button tone="paper" onClick={()=>{setDraft(saved);setConfirmed(false)}}>Reset</Button>
        <Button tone="mint" type="submit" disabled={!draft.name.trim()}>Save changes</Button>
      </div>
      {confirmed && <span role="status">Saved for this demo.</span>}
    </form>
  </div>
}

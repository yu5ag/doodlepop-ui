import { ShoppingBasket, Inbox as InboxIcon, LayoutDashboard, LogIn, ShoppingBag, User } from 'lucide-react'
import { Tabs } from '@doodlepop-ui/react'
import { Dashboard } from './dashboard'
import { Login, Profile } from './account'
import { Shop } from './shop'
import { Inbox } from './inbox'
import { Picnic } from './demos'
import './examples.css'

const screens = [
  {value:'dashboard',label:<><LayoutDashboard/>Dashboard</>,content:<Dashboard/>},
  {value:'login',label:<><LogIn/>Login</>,content:<Login/>},
  {value:'shop',label:<><ShoppingBag/>Shop</>,content:<Shop/>},
  {value:'inbox',label:<><InboxIcon/>Inbox</>,content:<Inbox/>},
  {value:'profile',label:<><User/>Profile</>,content:<Profile/>},
  {value:'picnic',label:<><ShoppingBasket/>Picnic</>,content:<Picnic/>},
]

export function Examples() {
  return <div className="showcase">
    <Tabs listProps={{className:"screen-tabs"}} tabProps={{className:"screen-tab"}} label="Example screens" items={screens} keepMounted/>
  </div>
}

import { useState } from 'react'
import { ArrowUpRight, ChevronRight, Coins, LayoutDashboard, Package, ShoppingBag, Sparkles, Store, Tags, Ticket } from 'lucide-react'
import { Avatar, Badge, BottomNav, Button, Card, Dialog, EmptyState, Pagination, SearchField, Select, SideMenu, StatCard } from '@doodlepop-ui/react'
import { Flower, Sticker, stickers } from './art'

const periods = [{value:'current',label:'This week'},{value:'previous',label:'Last week'}]
const days = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun']
const customers = ['Mimi','Leo','Kai','Pip','Bean','Ivy','Rue','Aki','June','Noa','Lou','Sam','Zoe','Bo']
const purchases = [
  [[0,7],[1,5],[2,14],[3,6],[1,6],[4,3],[2,5],[0,14],[5,8],[1,12],[2,5],[0,21],[5,6],[0,12]],
  [[3,5],[5,6],[0,8],[2,11],[4,3],[1,10],[2,9],[0,5],[1,11],[5,8],[0,11],[2,10],[1,7],[0,3]],
]
function salesFor(week: number) {
  const orders = purchases[week].map(([product,quantity],i)=>({
    product,quantity,customer:customers[i],number:1042-14*week-i,day:6-Math.floor(i/2),
    total:stickers[product].price*quantity,
  }))
  const byDay = days.map((label,i)=>({
    label, amount:orders.filter(o=>o.day===i).reduce((sum,o)=>sum+o.total,0),
  }))
  const products = stickers.map((sticker,i)=>({
    ...sticker, index:i, sold:orders.filter(o=>o.product===i).reduce((sum,o)=>sum+o.quantity,0),
  })).sort((a,b)=>b.sold-a.sold)
  return {orders,byDay,products, revenue:byDay.reduce((sum,d)=>sum+d.amount,0)}
}
const weeks = [salesFor(0),salesFor(1)]
type Sales = ReturnType<typeof salesFor>
const navigation = [
  {value:'overview',label:'Overview',icon:<LayoutDashboard/>},
  {value:'orders',label:'Orders',icon:<ShoppingBag/>},
  {value:'products',label:'Products',icon:<Package/>},
]

function Revenue({byDay}:Pick<Sales,'byDay'>) {
  const peak = Math.max(...byDay.map(d=>d.amount))
  const [day,setDay] = useState(byDay.findIndex(d=>d.amount===peak))
  return <Card className="revenue">
    <div className="split"><h3>Daily sales</h3><Badge tone="lemon" aria-live="polite">{byDay[day].label} · ${byDay[day].amount}</Badge></div>
    <div className="chart" role="group" aria-label="Daily sales">
      {byDay.map(({label,amount}, i)=>
        <button type="button" key={label} aria-pressed={i===day} aria-label={label+' $'+amount}
          onClick={()=>setDay(i)}>
          <span style={{height:(amount/peak*78)+'%'}}/>{label}
        </button>)}
    </div>
  </Card>
}

function Bestsellers({products,showAll}:{products:Sales['products']; showAll:()=>void}) {
  return <Card className="best">
    <div className="split">
      <h3>Top stickers</h3>
      <button type="button" className="plain" aria-label="View all products" onClick={showAll}><ArrowUpRight/></button>
    </div>
    {products.slice(0,3).map(item=><div className="product-line" key={item.index}>
      <span className="stamp" data-dp-tone={item.tone}><Sticker index={item.index}/></span>
      <span>{item.name}</span><strong>{item.sold}</strong>
    </div>)}
  </Card>
}

function Orders({orders}:Pick<Sales,'orders'>) {
  const [query,setQuery] = useState('')
  const [page,setPage] = useState(1)
  const filtered = orders.filter(o=>[o.customer,'#'+o.number,stickers[o.product].name].join(' ').toLowerCase().includes(query.toLowerCase().trim()))
  const size = 4
  return <div className="orders">
    <SearchField label="Search orders" value={query} onValueChange={v=>{setQuery(v);setPage(1)}}/>
    {filtered.slice((page-1)*size,page*size).map(order=>{
      const item = stickers[order.product]
      return <Dialog key={order.number} title={'Order #'+order.number}
        description={order.customer+' · '+days[order.day]} trigger={
          <button type="button" className="order-line">
            <span className="stamp" data-dp-tone={item.tone}><Sticker index={order.product}/></span>
            <span>{order.customer}<small>#{order.number} · {item.name}</small></span>
            <strong>${order.total}</strong><ChevronRight size={18}/>
          </button>}>
        <div className="split"><span>{order.quantity} × {item.name}</span><strong>${order.total}</strong></div>
        <Badge tone="mint">Paid</Badge>
      </Dialog>
    })}
    {filtered.length===0 ? <EmptyState icon={<ShoppingBag/>} title="No matching orders"
      action={<Button onClick={()=>setQuery('')}>Show all orders</Button>}/> :
      <Pagination count={Math.ceil(filtered.length/size)} page={page} onPageChange={setPage}/>}
  </div>
}

export function Dashboard() {
  const [section,setSection] = useState('overview')
  const [period,setPeriod] = useState('current')
  const week = period==='current'?0:1
  const stats = weeks[week]
  const nav = {itemClassName:'store-item',items:navigation,value:section,onValueChange:setSection,label:'Store sections'}
  return <div className="screen studio">
    <aside className="rail">
      <div className="store-logo"><Store/>Pop Shop</div>
      <SideMenu {...nav}/>
      <div className="rail-art"><Flower/><Sparkles size={24}/></div>
      <div className="owner"><Avatar name="Mochi" portrait="cat" tone="sky" size={40}/> Mochi</div>
    </aside>
    <section className="studio-content">
      <div className="split">
        <h2>{navigation.find(item=>item.value===section)?.label}</h2>
        <Select label="Reporting period" value={period} items={periods} onValueChange={v=>v&&setPeriod(v)}/>
      </div>
      {section==='overview' && <>
        <div className="metrics">
          <StatCard valueProps={{className:"metric-value"}} label="Revenue" icon={<Coins/>} value={'$'+stats.revenue} tone="mint"/>
          <StatCard valueProps={{className:"metric-value"}} label="Orders" icon={<ShoppingBag/>} value={stats.orders.length} tone="pink"/>
          <StatCard valueProps={{className:"metric-value"}} label="Units sold" icon={<Ticket/>} value={stats.products.reduce((n,p)=>n+p.sold,0)} tone="sky"/>
        </div>
        <div className="summary">
          <Revenue key={week} byDay={stats.byDay}/>
          <Bestsellers products={stats.products} showAll={()=>setSection('products')}/>
        </div>
      </>}
      {section==='orders' && <Orders key={week} orders={stats.orders}/>}
      {section==='products' && <div className="product-grid">
        {stats.products.map(item=><Card key={item.index} tone={item.tone}>
          <Sticker index={item.index}/><strong>{item.name}</strong>
          <span><Tags size={16}/>{item.sold} sold · ${item.price*item.sold}</span>
        </Card>)}
      </div>}
    </section>
    <div className="studio-dock"><BottomNav {...nav}/></div>
  </div>
}

import { useState } from 'react'
import { Check, PackageCheck, Plus, ShoppingBag, Trash2 } from 'lucide-react'
import { Badge, Button, Card, Drawer, EmptyState, NumberField } from '@doodlepop-ui/react'
import { Sticker, stickers } from './art'

const empty = stickers.map(()=>0)

export function Shop() {
  const [amounts,setAmounts] = useState(empty)
  const [open,setOpen] = useState(false)
  const [complete,setComplete] = useState(false)
  const count = amounts.reduce((sum,n)=>sum+n,0)
  const total = amounts.reduce((sum,n,i)=>sum+n*stickers[i].price,0)
  function change(index:number, count:number) {
    setAmounts(previous=>previous.map((n,i)=>i===index ? count : n))
  }
  function showBasket(next:boolean) {
    setOpen(next)
    if (next) setComplete(false)
  }
  return <div className="screen shop">
    <div className="split">
      <h2>Sticker shop</h2>
      <Drawer title="Your bag" open={open} onOpenChange={showBasket} trigger={
        <Button shape="pill" tone="ink"><ShoppingBag size={19}/> Bag <span aria-live="polite">{count}</span></Button>
      }>
        {count === 0 ? <EmptyState icon={complete?<PackageCheck size={50}/>:<ShoppingBag size={48}/>}
          title={complete?'Demo order placed!':'Your bag is empty'}
          action={<Button onClick={()=>setOpen(false)}>Keep shopping</Button>}/> :
          <>
            {amounts.map((n,i)=>n>0 && <div key={i} className="bag-line">
              <span className="stamp" data-dp-tone={stickers[i].tone}><Sticker index={i}/></span>
              <strong>{stickers[i].name}</strong><span>${n*stickers[i].price}</span>
              <NumberField label={stickers[i].name} value={n} min={1} max={99} onValueChange={v=>v!==null&&change(i,v)}/>
              <button type="button" className="plain" aria-label={'Remove '+stickers[i].name} onClick={()=>change(i,0)}><Trash2 size={20}/></button>
            </div>)}
            <div className="split"><strong>Total</strong><Badge tone="mint">${total}</Badge></div>
            <Button onClick={()=>{setComplete(true);setAmounts(empty)}}>Demo checkout <Check size={20}/></Button>
          </>}
      </Drawer>
    </div>
    <div className="shop-grid">
      {stickers.map(({name,price,tone},i)=><Card key={name} tone={tone}>
        <Sticker index={i}/>
        <div className="split">
          <div><h3>{name}</h3><strong>${price}</strong></div>
          <Button tone="paper" shape="square" aria-label={'Add '+name} disabled={amounts[i]>=99} onClick={()=>change(i,amounts[i]+1)}>
            <Plus size={20}/>{amounts[i]>0 && <span>{amounts[i]}</span>}
          </Button>
        </div>
      </Card>)}
    </div>
  </div>
}

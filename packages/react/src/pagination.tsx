'use client'

import { Button } from '@base-ui/react/button'
import { useEffect, useRef, useState } from 'react'
import type { ElementProps } from './props.js'

export type PaginationProps = ElementProps<'nav'> & {
  count: number
  page?: number
  defaultPage?: number
  onPageChange?: (page: number) => void
  visibleCount?: number
  label?: string
  previousLabel?: string
  nextLabel?: string
}

export function Pagination({ count, page, defaultPage = 1, onPageChange, visibleCount = 3, label = 'Pages',
  previousLabel = 'Previous page', nextLabel = 'Next page', className = '', ...props }: PaginationProps) {
  const [selected, setSelected] = useState(defaultPage)
  const last = Number.isFinite(count) ? Math.max(0, Math.floor(count)) : 0
  const requested = page ?? selected
  const current = Math.max(1, Math.min(last, Number.isFinite(requested) ? Math.floor(requested) : 1))
  const previous = useRef(current)
  useEffect(()=>{
    if (page === undefined && selected !== current) {
      setSelected(current)
      if (last && previous.current !== current) onPageChange?.(current)
    }
    previous.current = current
  }, [current, page, selected, last, onPageChange])
  if (!last) return null
  const length = Math.min(last, Number.isFinite(visibleCount) ? Math.max(1, Math.floor(visibleCount)) : 3)
  const start = Math.max(1, Math.min(last - length + 1, current - Math.floor(length / 2)))
  function go(next: number) {
    if (page === undefined) setSelected(next)
    onPageChange?.(next)
  }
  return <nav aria-label={label} {...props} className={'dp-pages ' + className}>
    <Button type="button" aria-label={previousLabel} disabled={current===1} onClick={()=>go(current-1)}>‹</Button>
    {Array.from({length}, (_,i)=>start+i).map(n=>
      <Button key={n} type="button" aria-current={n===current?'page':undefined} onClick={()=>go(n)}>{n}</Button>)}
    <Button type="button" aria-label={nextLabel} disabled={current===last} onClick={()=>go(current+1)}>›</Button>
  </nav>
}

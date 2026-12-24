'use client'

import { useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react'
import type { ElementProps } from './props.js'
import type { Tone } from './palette.js'

export type SortableItem = {
  value: string
  label: string
  leading?: ReactNode
  trailing?: ReactNode
}

export type SortableListProps = ElementProps<'div', 'defaultValue'> & {
  label: string
  items: readonly SortableItem[]
  value?: readonly string[]
  defaultValue?: readonly string[]
  onValueChange?: (value: string[]) => void
  tone?: Tone
  disabled?: boolean
  handleLabel?: (label: string) => string
  positionLabel?: (label: string, position: number, count: number) => string
}

type Grab = { pointer: number; y: number; centers: number[]; min: number; max: number }
type Drag = { from: number; to: number; offset: number; size: number }

function arrange(items: readonly SortableItem[], order: readonly string[] | undefined) {
  if (!order) return items
  const known = order.flatMap(value => items.find(item => item.value === value) ?? [])
  return [...known, ...items.filter(item => !order.includes(item.value))]
}

export function SortableList({ label, items, value, defaultValue, onValueChange, tone = 'lemon', disabled = false,
  handleLabel = name => 'Reorder ' + name,
  positionLabel = (name, position, count) => `${name} moved to ${position} of ${count}`,
  className = '', ...props }: SortableListProps) {
  const [order, setOrder] = useState(defaultValue)
  const [drag, setDrag] = useState<Drag | null>(null)
  const [message, setMessage] = useState('')
  const list = useRef<HTMLUListElement>(null)
  const grab = useRef<Grab | null>(null)
  const sorted = arrange(items, value ?? order)

  useLayoutEffect(() => {
    if (drag) list.current?.children[drag.from]?.scrollIntoView({ block: 'nearest', behavior: 'instant' })
  }, [drag])

  function move(from: number, to: number) {
    const moved = sorted[from]
    if (!moved || from === to || to < 0 || to >= sorted.length) return
    const next = sorted.map(item => item.value).filter(name => name !== moved.value)
    next.splice(to, 0, moved.value)
    if (value === undefined) setOrder(next)
    setMessage(positionLabel(moved.label, to + 1, sorted.length))
    onValueChange?.(next)
  }

  function start(event: PointerEvent<HTMLButtonElement>, from: number) {
    if (!list.current || event.button !== 0 || grab.current) return
    // Positions are relative to the list, so they hold while the page scrolls under the pointer.
    const { top, height } = list.current.getBoundingClientRect()
    const rows = Array.from(list.current.children, row => row.getBoundingClientRect())
    const row = rows[from]!
    grab.current = {
      pointer: event.pointerId, y: event.clientY - top, centers: rows.map(rect => rect.top - top + rect.height / 2),
      min: top - row.top, max: top + height - row.bottom,
    }
    event.currentTarget.setPointerCapture(event.pointerId)
    setDrag({ from, to: from, offset: 0, size: row.height })
  }

  function follow(event: PointerEvent<HTMLButtonElement>) {
    if (!drag || !list.current || grab.current?.pointer !== event.pointerId) return
    const { y, centers, min, max } = grab.current
    const offset = Math.max(min, Math.min(max, event.clientY - list.current.getBoundingClientRect().top - y))
    const center = centers[drag.from]! + offset
    // A row changes places once the dragged edge crosses its middle.
    const to = centers.filter((middle, i) => {
      if (i === drag.from) return false
      return middle < center + (i > drag.from ? drag.size : -drag.size) / 2
    }).length
    setDrag({ ...drag, to, offset })
  }

  function stop() {
    grab.current = null
    setDrag(null)
  }

  function drop(event: PointerEvent<HTMLButtonElement>) {
    if (grab.current?.pointer !== event.pointerId) return
    stop()
    if (drag) move(drag.from, drag.to)
  }

  function press(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (drag) {
      if (event.key !== 'Escape') return
      event.preventDefault()
      event.stopPropagation()
      stop()
      return
    }
    const target = { ArrowUp: index - 1, ArrowDown: index + 1, Home: 0, End: sorted.length - 1 }[event.key]
    if (target === undefined) return
    event.preventDefault()
    move(index, target)
  }

  function shift(index: number) {
    if (!drag) return undefined
    if (index === drag.from) return `translateY(${drag.offset}px)`
    if (index > drag.from && index <= drag.to) return `translateY(${-drag.size}px)`
    if (index < drag.from && index >= drag.to) return `translateY(${drag.size}px)`
    return undefined
  }

  return <div {...props} className={'dp-sortable ' + className} data-dp-tone={tone} data-sorting={drag ? '' : undefined}>
    <ul role="list" aria-label={label} ref={list}>
      {sorted.map((item, index) => <li key={item.value} className="dp-sortable-item" style={{ transform: shift(index) }}
        data-dragging={drag?.from === index ? '' : undefined}>
        {item.leading != null && <span className="dp-row-slot">{item.leading}</span>}
        <span className="dp-row-text">{item.label}</span>
        {item.trailing != null && <span className="dp-row-slot">{item.trailing}</span>}
        <button type="button" className="dp-field-action dp-grip" aria-label={handleLabel(item.label)} disabled={disabled}
          onKeyDown={event => press(event, index)} onPointerDown={event => start(event, index)} onPointerMove={follow}
          onPointerUp={drop} onPointerCancel={stop}>
          <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" fill="currentColor">
            <circle cx="7" cy="4" r="2" /><circle cx="13" cy="4" r="2" /><circle cx="7" cy="10" r="2" />
            <circle cx="13" cy="10" r="2" /><circle cx="7" cy="16" r="2" /><circle cx="13" cy="16" r="2" />
          </svg>
        </button>
      </li>)}
    </ul>
    <span role="status" className="dp-hidden-text">{message}</span>
  </div>
}

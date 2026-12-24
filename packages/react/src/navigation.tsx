'use client'

import { Button } from '@base-ui/react/button'
import { Fragment, useRef, useState, type ComponentPropsWithoutRef, type ReactElement, type ReactNode, type RefObject } from 'react'
import type { ElementProps, OpenProps } from './props.js'
import { useSelection } from './selection.js'
import { Tooltip } from './tooltip.js'

export type NavigationItem = {
  value: string
  label: string
  icon?: ReactNode
  badge?: ReactNode
  href?: string
  disabled?: boolean
  className?: string
}

export type NavigationProps = ElementProps<'nav', 'defaultValue'> & {
  label: string
  items: readonly NavigationItem[]
  value?: string | null
  defaultValue?: string
  onValueChange?: (value: string) => void
  labelVisibility?: 'auto' | 'always' | 'selected' | 'hidden'
  itemClassName?: string
  renderLink?: (item: NavigationItem, props: ComponentPropsWithoutRef<'a'>) => ReactElement
}

type CommonProps = Omit<NavigationProps, 'labelVisibility'> & {
  labelVisibility?: NavigationProps['labelVisibility'] | 'fit'
  hints?: boolean
  portalContainer?: OpenProps['portalContainer']
}

export function Navigation({ label, items, value, defaultValue, onValueChange, labelVisibility = 'auto',
  itemClassName, renderLink, hints = false, portalContainer, ...props }: CommonProps) {
  const { active, select } = useSelection(items, value, defaultValue, next=>{
    if (next !== null) onValueChange?.(next)
  })
  function element(item: NavigationItem, text?: RefObject<HTMLSpanElement | null>) {
    const content = <>
      {item.icon && <span className="dp-nav-icon" aria-hidden="true">{item.icon}</span>}
      <span className="dp-nav-text" ref={text}>{item.label}</span>
      {item.badge != null && <span className="dp-nav-badge">{item.badge}</span>}
    </>
    const current = active === item.value ? 'page' : undefined
    const className = ['dp-nav-item', itemClassName, item.className].filter(Boolean).join(' ')
    if (item.href && !item.disabled) {
      const link: ComponentPropsWithoutRef<'a'> = {
        className, href: item.href, 'aria-current': current, children: content,
        onClick(event) {
          if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return
          select(item.value)
        },
      }
      return renderLink ? renderLink(item, link) : <a {...link} />
    }
    return <Button type="button" className={className} disabled={item.disabled}
      aria-current={current} onClick={()=>select(item.value)}>{content}</Button>
  }
  return <nav aria-label={label} {...props} data-labels={labelVisibility}>
    {items.map(item => {
      if (!hints || !item.icon) return <Fragment key={item.value}>{element(item)}</Fragment>
      return <Hint key={item.value} label={item.label} portal={portalContainer === undefined ? {} : { portalContainer }}>
        {text => element(item, text)}
      </Hint>
    })}
  </nav>
}

type HintProps = {
  label: string
  portal: Pick<OpenProps, 'portalContainer'>
  children: (text: RefObject<HTMLSpanElement | null>) => ReactElement
}

// Names an item on hover or focus, but only while its own label is out of sight.
function Hint({ label, portal, children }: HintProps) {
  const text = useRef<HTMLSpanElement>(null)
  const [open, setOpen] = useState(false)
  return <Tooltip {...portal} content={label} side="right" open={open}
    onOpenChange={next => setOpen(next && text.current !== null && text.current.offsetWidth <= 1)}>{children(text)}</Tooltip>
}

'use client'

import { Button } from '@base-ui/react/button'
import { Fragment, type ComponentPropsWithoutRef, type ReactElement, type ReactNode } from 'react'
import type { ElementProps } from './props.js'
import { useSelection } from './selection.js'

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

export function Navigation({ label, items, value, defaultValue, onValueChange, labelVisibility = 'auto',
  itemClassName, renderLink, ...props }: NavigationProps) {
  const { active, select } = useSelection(items, value, defaultValue, next=>{
    if (next !== null) onValueChange?.(next)
  })
  return <nav aria-label={label} {...props} data-labels={labelVisibility}>
    {items.map(item => {
      const content = <>
        {item.icon && <span className="dp-nav-icon" aria-hidden="true">{item.icon}</span>}
        <span className="dp-nav-text">{item.label}</span>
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
        if (renderLink) return <Fragment key={item.value}>{renderLink(item,link)}</Fragment>
        return <a key={item.value} {...link} />
      }
      return <Button key={item.value} type="button" className={className} disabled={item.disabled}
        aria-current={current} onClick={()=>select(item.value)}>{content}</Button>
    })}
  </nav>
}

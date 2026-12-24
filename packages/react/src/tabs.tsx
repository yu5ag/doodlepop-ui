'use client'

import { Tabs as BaseTabs } from '@base-ui/react/tabs'
import type { ReactNode } from 'react'
import type { ElementProps, SlotProps } from './props.js'
import { useSelection } from './selection.js'

export type TabsProps = ElementProps<'div', 'defaultValue'> & {
  label: string
  items: readonly { value: string; label: ReactNode; content: ReactNode; disabled?: boolean }[]
  value?: string | null
  defaultValue?: string | null
  onValueChange?: (value: string | null) => void
  keepMounted?: boolean
  listProps?: SlotProps<'div'>
  tabProps?: SlotProps<'button', 'disabled'>
  panelProps?: SlotProps<'div'>
}

export function Tabs({ label, items, value, defaultValue, onValueChange, keepMounted, listProps,
  tabProps, panelProps, className = '', ...props }: TabsProps) {
  const { active, select } = useSelection(items, value, defaultValue, next=>onValueChange?.(next))
  return <BaseTabs.Root {...props} className={'dp-tabs ' + className} value={active}
    onValueChange={next=>select(next === null ? null : String(next))}>
    <BaseTabs.List aria-label={label} {...listProps} className={'dp-tablist ' + (listProps?.className ?? '')}>
      {items.map(item => <BaseTabs.Tab {...tabProps} key={item.value} value={item.value} disabled={item.disabled}>
        {item.label}
      </BaseTabs.Tab>)}
    </BaseTabs.List>
    {items.map(item => <BaseTabs.Panel {...panelProps} key={item.value} value={item.value} keepMounted={keepMounted}>
      {item.content}
    </BaseTabs.Panel>)}
  </BaseTabs.Root>
}

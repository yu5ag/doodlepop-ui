'use client'

import { Menu } from '@base-ui/react/menu'
import type { ReactElement, ReactNode } from 'react'
import { mergeProps } from '@base-ui/react/merge-props'
import type { ElementProps, OpenProps } from './props.js'

export type DropdownMenuProps = ElementProps<'div', 'onSelect'> & OpenProps & {
  trigger: ReactElement
  items: readonly { value: string; label: string; icon?: ReactNode; disabled?: boolean }[]
  onSelect?: (value: string) => void
  align?: 'start' | 'center' | 'end'
}

export function DropdownMenu({ trigger, items, onSelect, align = 'end',
  open, defaultOpen, onOpenChange, portalContainer, popupProps, ...props }: DropdownMenuProps) {
  const popup = mergeProps<'div'>({ className: 'dp-menu' }, props, popupProps)
  return <Menu.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
    <Menu.Trigger render={trigger} />
    <Menu.Portal container={portalContainer}>
      <Menu.Positioner className="dp-float" align={align} sideOffset={8}>
        <Menu.Popup {...popup}>
          {items.map(item=><Menu.Item key={item.value} disabled={item.disabled} label={item.label}
            onClick={()=>onSelect?.(item.value)}>{item.icon}{item.label}</Menu.Item>)}
        </Menu.Popup>
      </Menu.Positioner>
    </Menu.Portal>
  </Menu.Root>
}

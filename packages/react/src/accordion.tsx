'use client'

import { Accordion as BaseAccordion } from '@base-ui/react/accordion'
import type { ReactNode } from 'react'
import type { ElementProps, SlotProps } from './props.js'

export type AccordionProps = ElementProps<'div', 'defaultValue'> & {
  triggerProps?: SlotProps<'button'>
  panelProps?: SlotProps<'div'>
  keepMounted?: boolean
  disabled?: boolean
  items: readonly { value: string; title: ReactNode; content: ReactNode; disabled?: boolean }[]
  multiple?: boolean
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (value: string[]) => void
}

export function Accordion({ items, triggerProps, panelProps, className = '', ...props }: AccordionProps) {
  return <BaseAccordion.Root<string> {...props} className={'dp-accordion ' + className}>
    {items.map(item => <BaseAccordion.Item key={item.value} value={item.value} disabled={item.disabled ?? false}>
      <BaseAccordion.Header className="dp-question">
        <BaseAccordion.Trigger {...triggerProps}>{item.title}<span className="dp-accordion-icon" aria-hidden="true">+</span></BaseAccordion.Trigger>
      </BaseAccordion.Header>
      <BaseAccordion.Panel {...panelProps} className={'dp-answer ' + (panelProps?.className ?? '')}>{item.content}</BaseAccordion.Panel>
    </BaseAccordion.Item>)}
  </BaseAccordion.Root>
}

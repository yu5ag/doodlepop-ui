'use client'

import { Tooltip as BaseTooltip } from '@base-ui/react/tooltip'
import type { ReactElement, ReactNode } from 'react'
import { mergeProps } from '@base-ui/react/merge-props'
import type { ElementProps, OpenProps } from './props.js'

export type TooltipProps = ElementProps<'div', 'content'> & OpenProps & {
  children: ReactElement
  content: ReactNode
  side?: 'top' | 'bottom' | 'left' | 'right'
  delay?: number
}

export function Tooltip({ children, content, side = 'top', delay = 200,
  open, defaultOpen, onOpenChange, portalContainer, popupProps, ...props }: TooltipProps) {
  const popup = mergeProps<'div'>({ className: 'dp-tooltip' }, props, popupProps)
  return <BaseTooltip.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
    <BaseTooltip.Trigger render={children} delay={delay} />
    <BaseTooltip.Portal container={portalContainer}>
      <BaseTooltip.Positioner className="dp-float" side={side} sideOffset={8}>
        <BaseTooltip.Popup {...popup}>{content}</BaseTooltip.Popup>
      </BaseTooltip.Positioner>
    </BaseTooltip.Portal>
  </BaseTooltip.Root>
}

'use client'

import { Dialog } from '@base-ui/react/dialog'
import type { ReactElement, ReactNode } from 'react'
import { mergeProps } from '@base-ui/react/merge-props'
import type { ModalProps } from './props.js'
import { Titlebar } from './titlebar.js'

export type DrawerProps = ModalProps & {
  title: ReactNode
  trigger?: ReactElement
  children: ReactNode
  side?: 'left' | 'right' | 'bottom'
  closeLabel?: string
}

export function Drawer({ title, trigger, children, side = 'right', tone, closeLabel = 'Close',
  backdropProps, initialFocus, finalFocus, open, defaultOpen, onOpenChange, portalContainer, popupProps, ...props }: DrawerProps) {
  const popup = mergeProps<'div'>({ className: 'dp-drawer' }, props, popupProps)
  return <Dialog.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
    {trigger && <Dialog.Trigger render={trigger} />}
    <Dialog.Portal container={portalContainer}>
      <Dialog.Backdrop forceRender {...backdropProps} className={'dp-shade ' + (backdropProps?.className ?? '')} />
      <Dialog.Popup {...popup} initialFocus={initialFocus} finalFocus={finalFocus} data-side={side} data-dp-tone={tone}>
        <Titlebar title={title} closeLabel={closeLabel} tone={tone} />
        {children}
      </Dialog.Popup>
    </Dialog.Portal>
  </Dialog.Root>
}

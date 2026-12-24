'use client'

import { Dialog } from '@base-ui/react/dialog'
import type { ReactElement, ReactNode } from 'react'
import { mergeProps } from '@base-ui/react/merge-props'
import type { ModalProps } from './props.js'

export type DrawerProps = ModalProps & {
  title: ReactNode
  trigger?: ReactElement
  children: ReactNode
  side?: 'left' | 'right' | 'bottom'
  closeLabel?: string
}

export function Drawer({ title, trigger, children, side = 'right', closeLabel = 'Close',
  backdropProps, initialFocus, finalFocus, open, defaultOpen, onOpenChange, portalContainer, popupProps, ...props }: DrawerProps) {
  const popup = mergeProps<'div'>({ className: 'dp-drawer' }, props, popupProps)
  return <Dialog.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
    {trigger && <Dialog.Trigger render={trigger} />}
    <Dialog.Portal container={portalContainer}>
      <Dialog.Backdrop {...backdropProps} className={'dp-shade ' + (backdropProps?.className ?? '')} />
      <Dialog.Popup {...popup} initialFocus={initialFocus} finalFocus={finalFocus} data-side={side}>
        <div className="dp-titlebar">
          <Dialog.Title className="dp-title">{title}</Dialog.Title>
          <Dialog.Close aria-label={closeLabel} className="dp-close">
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20">
              <path d="m4 4 12 12M16 4 4 16" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </Dialog.Close>
        </div>
        {children}
      </Dialog.Popup>
    </Dialog.Portal>
  </Dialog.Root>
}

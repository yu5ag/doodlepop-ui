'use client'

import { Dialog as BaseDialog } from '@base-ui/react/dialog'
import type { ReactElement, ReactNode } from 'react'
import { mergeProps } from '@base-ui/react/merge-props'
import type { ModalProps } from './props.js'

export type DialogProps = ModalProps & {
  trigger?: ReactElement
  title: ReactNode
  description?: ReactNode
  children?: ReactNode
  closeLabel?: string
}

export function Dialog({ trigger, title, description, children, closeLabel = 'Close',
  backdropProps, initialFocus, finalFocus, open, defaultOpen, onOpenChange, portalContainer, popupProps, ...props }: DialogProps) {
  const popup = mergeProps<'div'>({ className: 'dp-dialog' }, props, popupProps)
  return <BaseDialog.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
    {trigger && <BaseDialog.Trigger render={trigger} />}
    <BaseDialog.Portal container={portalContainer}>
      <BaseDialog.Backdrop {...backdropProps} className={'dp-shade ' + (backdropProps?.className ?? '')} />
      <BaseDialog.Popup {...popup} initialFocus={initialFocus} finalFocus={finalFocus}>
        <div className="dp-titlebar">
          <BaseDialog.Title className="dp-title">{title}</BaseDialog.Title>
          <BaseDialog.Close className="dp-close" aria-label={closeLabel}>
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
              <path d="m4 4 12 12M16 4 4 16" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </BaseDialog.Close>
        </div>
        {description && <BaseDialog.Description className="dp-description">{description}</BaseDialog.Description>}
        {children}
      </BaseDialog.Popup>
    </BaseDialog.Portal>
  </BaseDialog.Root>
}

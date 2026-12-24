'use client'

import { Dialog as BaseDialog } from '@base-ui/react/dialog'
import type { ReactElement, ReactNode } from 'react'
import { mergeProps } from '@base-ui/react/merge-props'
import type { ModalProps } from './props.js'
import { Titlebar } from './titlebar.js'

export type DialogProps = ModalProps & {
  trigger?: ReactElement
  title: ReactNode
  description?: ReactNode
  children?: ReactNode
  closeLabel?: string
}

export function Dialog({ trigger, title, description, children, tone, closeLabel = 'Close',
  backdropProps, initialFocus, finalFocus, open, defaultOpen, onOpenChange, portalContainer, popupProps, ...props }: DialogProps) {
  const popup = mergeProps<'div'>({ className: 'dp-dialog' }, props, popupProps)
  return <BaseDialog.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
    {trigger && <BaseDialog.Trigger render={trigger} />}
    <BaseDialog.Portal container={portalContainer}>
      <BaseDialog.Backdrop forceRender {...backdropProps} className={'dp-shade ' + (backdropProps?.className ?? '')} />
      <BaseDialog.Popup data-dp-tone={tone} {...popup} initialFocus={initialFocus} finalFocus={finalFocus}>
        <Titlebar title={title} closeLabel={closeLabel} tone={tone} />
        {description && <BaseDialog.Description className="dp-description">{description}</BaseDialog.Description>}
        {children}
      </BaseDialog.Popup>
    </BaseDialog.Portal>
  </BaseDialog.Root>
}

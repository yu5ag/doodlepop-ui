'use client'

import { Toast } from '@base-ui/react/toast'
import { useMemo, type ReactNode } from 'react'
import type { ElementProps, OpenProps } from './props.js'
import type { Tone } from './palette.js'

export type ToastOptions = {
  id?: string
  title: ReactNode
  description?: ReactNode
  icon?: ReactNode
  tone?: Tone
  action?: { label: string; onClick: () => void }
  timeout?: number
  priority?: 'low' | 'high'
  onClose?: () => void
}

export type ToastActions = {
  add: (options: ToastOptions) => string
  update: (id: string, changes: Partial<Omit<ToastOptions, 'id'>>) => void
  close: (id?: string) => void
}

export type ToastProviderProps = ElementProps<'div'> & Pick<OpenProps, 'portalContainer'> & {
  children?: ReactNode
  timeout?: number
  limit?: number
  side?: 'top' | 'bottom'
  align?: 'start' | 'center' | 'end'
  closeLabel?: string
}

export function ToastProvider({ children, timeout = 5000, limit = 3, side = 'bottom', align = 'center',
  closeLabel = 'Close', portalContainer, className = '', ...props }: ToastProviderProps) {
  return <Toast.Provider timeout={timeout} limit={limit}>
    {children}
    <Toast.Portal container={portalContainer}>
      <Toast.Viewport {...props} className={'dp-toasts ' + className} data-side={side} data-align={align}>
        <Toasts side={side} closeLabel={closeLabel} />
      </Toast.Viewport>
    </Toast.Portal>
  </Toast.Provider>
}

export function useToast(): ToastActions {
  const { add, update, close } = Toast.useToastManager<Partial<ToastOptions>>()
  return useMemo(()=>({
    add: options=>add({ ...options, data: options }),
    update: (id, changes)=>update(id, toast=>({ ...changes, data: { ...toast.data, ...changes } })),
    close,
  }), [add, update, close])
}

function Toasts({ side, closeLabel }: Required<Pick<ToastProviderProps, 'side' | 'closeLabel'>>) {
  const { toasts, close } = Toast.useToastManager<Partial<ToastOptions>>()
  return toasts.map(toast=>{
    const { icon, tone = 'mint', action } = toast.data ?? {}
    return <Toast.Root key={toast.id} toast={toast} className="dp-toast" data-dp-tone={tone}
      swipeDirection={[side === 'top' ? 'up' : 'down', 'left', 'right']}>
      <Toast.Content className="dp-toast-body">
        {icon != null && <span className="dp-toast-icon" aria-hidden="true">{icon}</span>}
        <div className="dp-toast-text">
          <Toast.Title render={<strong />} />
          <Toast.Description render={<span />} />
        </div>
        {action && <Toast.Action className="dp-button" data-dp-tone="paper" data-size="sm" onClick={()=>{
          action.onClick()
          close(toast.id)
        }}>{action.label}</Toast.Action>}
        <Toast.Close className="dp-close" aria-label={closeLabel}>
          <svg width="16" height="16" viewBox="0 0 20 20" aria-hidden="true">
            <path d="m4 4 12 12M16 4 4 16" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          </svg>
        </Toast.Close>
      </Toast.Content>
    </Toast.Root>
  })
}

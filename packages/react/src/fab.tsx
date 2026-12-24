'use client'

import type { ReactNode } from 'react'
import { Button, type ButtonProps } from './button.js'

export type FabProps = Omit<ButtonProps, 'shape' | 'children' | 'aria-label'> & {
  label: string
  children: ReactNode
  extended?: boolean | 'sm' | 'md' | 'lg'
  fixed?: boolean
}

export function Fab({ label, children, extended = false, fixed = false, tone = 'pink', className = '', ...props }: FabProps) {
  return <Button {...props} tone={tone} aria-label={extended === true ? undefined : label} className={'dp-fab ' + className}
    data-extended={extended === true ? '' : extended || undefined} data-fixed={fixed ? '' : undefined}>
    <span className="dp-fab-icon" aria-hidden="true">{children}</span>
    {extended && <span className="dp-fab-label">{label}</span>}
  </Button>
}

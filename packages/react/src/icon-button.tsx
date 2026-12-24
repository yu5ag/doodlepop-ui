'use client'

import type { ReactNode } from 'react'
import { Button, type ButtonProps } from './button.js'

export type IconButtonProps = Omit<ButtonProps, 'shape' | 'children' | 'aria-label'> & {
  label: string
  children: ReactNode
}

export function IconButton({ label, className = '', ...props }: IconButtonProps) {
  return <Button {...props} aria-label={label} className={'dp-icon-button ' + className} />
}

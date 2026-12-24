'use client'

import type { ReactNode } from 'react'
import type { ElementProps } from './props.js'

export type EmptyStateProps = ElementProps<'div', 'title'> & {
  title: ReactNode
  description?: ReactNode
  icon?: ReactNode
  action?: ReactNode
}

export function EmptyState({ title, description, icon, action, className = '', ...props }: EmptyStateProps) {
  return <div {...props} className={'dp-empty ' + className}>
    {icon}
    <strong>{title}</strong>
    {description && <span>{description}</span>}
    {action}
  </div>
}

'use client'

import type { ReactNode } from 'react'
import type { ElementProps } from './props.js'
import type { Tone } from './palette.js'

export type FieldRowProps = ElementProps<'div'> & {
  icon: ReactNode
  children: ReactNode
  tone?: Tone
}

export function FieldRow({ icon, tone, children, className = '', ...props }: FieldRowProps) {
  return <div {...props} className={'dp-field-row ' + className}>
    <span className="dp-stamp" data-dp-tone={tone} aria-hidden="true">{icon}</span>
    <div>{children}</div>
  </div>
}

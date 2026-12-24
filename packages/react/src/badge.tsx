'use client'

import type { ReactNode } from 'react'
import type { ElementProps, Size } from './props.js'
import type { Tone } from './palette.js'

export type BadgeProps = ElementProps<'span'> & { children?: ReactNode; size?: Size; tone?: Tone }

export function Badge({ tone = 'pink', size = 'md', className = '', ...props }: BadgeProps) {
  return <span className={'dp-badge ' + className} data-dp-tone={tone} data-size={size} {...props} />
}

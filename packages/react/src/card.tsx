'use client'

import type { ReactNode } from 'react'
import type { ElementProps } from './props.js'
import type { Tone } from './palette.js'

export type CardProps = ElementProps<'div'> & { children?: ReactNode; tone?: Tone }

export function Card({ tone = 'paper', className = '', ...props }: CardProps) {
  return <div className={'dp-card ' + className} data-dp-tone={tone} {...props} />
}

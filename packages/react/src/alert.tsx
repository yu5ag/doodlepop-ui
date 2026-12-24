'use client'

import type { ReactNode } from 'react'
import type { ElementProps } from './props.js'
import type { Tone } from './palette.js'

export type AlertProps = ElementProps<'div'> & { children?: ReactNode; tone?: Tone }

export function Alert({ tone = 'mint', className = '', ...props }: AlertProps) {
  return <div role="status" className={'dp-alert ' + className} data-dp-tone={tone} {...props} />
}

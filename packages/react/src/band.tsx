'use client'

import type { ReactNode } from 'react'
import type { ElementProps } from './props.js'
import type { Tone } from './palette.js'

export type BandProps = ElementProps<'div'> & { children?: ReactNode; tone?: Tone }

export function Band({ tone, children, className = '', ...props }: BandProps) {
  return <div {...props} className={'dp-band ' + className} data-dp-tone={tone}>
    <div className="dp-band-body">{children}</div>
    <svg className="dp-band-edge" viewBox="0 0 400 16" preserveAspectRatio="none" aria-hidden="true">
      <path d="M-4-4V8C48 13 96 4 152 8S262 14 306 8S380 5 404 9V-4Z" />
    </svg>
  </div>
}

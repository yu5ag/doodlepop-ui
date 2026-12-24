'use client'

import type { ElementProps, Size } from './props.js'
import type { Tone } from './palette.js'

export type SpinnerProps = ElementProps<'span'> & {
  label?: string
  size?: Size
  tone?: Tone
}

const arc = 'M21 5C30 5 36 12 35 21S27 36 18 35 4 27 5 18'

export function Spinner({ label = 'Loading', size = 'md', tone = 'pink', className = '', ...props }: SpinnerProps) {
  return <span role={label ? 'status' : undefined} aria-hidden={label ? undefined : true} {...props}
    className={'dp-spinner ' + className} data-size={size} data-dp-tone={tone}>
    <svg viewBox="0 0 40 40" aria-hidden="true" fill="none" strokeLinecap="round">
      <path d={arc} stroke="currentColor" strokeWidth="9.5" />
      <path className="dp-spinner-paint" d={arc} strokeWidth="4" />
    </svg>
    {label && <span className="dp-hidden-text">{label}</span>}
  </span>
}

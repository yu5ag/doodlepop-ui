'use client'

import { Toggle as BaseToggle } from '@base-ui/react/toggle'
import type { ReactNode } from 'react'
import type { ElementProps, Size } from './props.js'
import type { Tone } from './palette.js'

export type ToggleProps = ElementProps<'button', 'value'> & {
  size?: Size
  value?: string
  label: string
  children: ReactNode
  tone?: Tone
  pressed?: boolean
  defaultPressed?: boolean
  onPressedChange?: (pressed: boolean) => void
}

export function Toggle({ label, tone = 'pink', size = 'md', className = '', ...props }: ToggleProps) {
  return <BaseToggle aria-label={label} {...props} className={'dp-toggle ' + className} data-dp-tone={tone} data-size={size} />
}

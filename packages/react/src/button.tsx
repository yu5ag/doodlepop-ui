'use client'

import { Button as BaseButton } from '@base-ui/react/button'
import type { ReactNode } from 'react'
import type { ElementProps, Size } from './props.js'
import type { Tone } from './palette.js'

export type ButtonProps = ElementProps<'button'> & {
  children?: ReactNode
  tone?: Tone
  size?: Size
  shape?: 'round' | 'square' | 'pill'
}

export function Button({ tone = 'lemon', size = 'md', shape = 'round', className = '', type = 'button', ...props }: ButtonProps) {
  return <BaseButton type={type} className={'dp-button ' + className} data-dp-tone={tone}
    data-size={size} data-shape={shape} {...props} />
}

'use client'

import { Button as BaseButton } from '@base-ui/react/button'
import type { ReactNode } from 'react'
import type { ElementProps, Size } from './props.js'
import type { Tone } from './palette.js'
import { Spinner } from './spinner.js'

export type ButtonProps = ElementProps<'button'> & {
  children?: ReactNode
  tone?: Tone
  size?: Size
  shape?: 'round' | 'square' | 'pill'
  loading?: boolean
}

export function Button({ tone = 'lemon', size = 'md', shape = 'round', loading = false, disabled = false, children,
  className = '', type = 'button', ...props }: ButtonProps) {
  // A loading button keeps its focus and its name while it ignores presses.
  return <BaseButton type={type} className={'dp-button ' + className} data-dp-tone={tone}
    data-size={size} data-shape={shape} {...props} disabled={disabled || loading} focusableWhenDisabled={loading}
    aria-busy={loading || props['aria-busy']} data-loading={loading ? '' : undefined}>
    {children}
    {loading && <Spinner label="" size="sm" tone={tone} />}
  </BaseButton>
}

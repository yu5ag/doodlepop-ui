'use client'

import { Switch as BaseSwitch } from '@base-ui/react/switch'
import type { Ref } from 'react'
import type { ElementProps, Size } from './props.js'
import type { Tone } from './palette.js'

export type SwitchProps = ElementProps<'span', 'ref' | 'onChange'> & {
  rootProps?: ElementProps<'label'>
  size?: Size
  tone?: Tone
  form?: string
  inputRef?: Ref<HTMLInputElement>
  label: string
  hideLabel?: boolean
  name?: string
  checked?: boolean
  defaultChecked?: boolean
  disabled?: boolean
  required?: boolean
  readOnly?: boolean
  value?: string
  onCheckedChange?: (checked: boolean) => void
  ref?: Ref<HTMLElement>
}

export function Switch({ label, hideLabel, rootProps, className = '', tone, size = 'md', ...props }: SwitchProps) {
  return (
    <label {...rootProps} className={'dp-setting ' + (rootProps?.className ?? '')}>
      <BaseSwitch.Root {...props} aria-label={label} className={'dp-switch ' + className} data-dp-tone={tone} data-size={size}>
        <BaseSwitch.Thumb className="dp-thumb">
          <svg aria-hidden="true" viewBox="0 0 40 40" fill="currentColor">
            <ellipse cx="14" cy="16" rx="2.1" ry="4" />
            <ellipse cx="26" cy="16" rx="2.1" ry="4" />
            <g fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path className="dp-happy" d="M12 23c4 9 13 9 16-1" />
              <path className="dp-calm" d="M15 26q5-1 10 0" />
            </g>
          </svg>
        </BaseSwitch.Thumb>
      </BaseSwitch.Root>
      {!hideLabel && label}
    </label>
  )
}

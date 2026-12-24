'use client'

import { Checkbox as BaseCheckbox } from '@base-ui/react/checkbox'
import type { Ref, ReactNode } from 'react'
import type { ElementProps, Size } from './props.js'
import type { Tone } from './palette.js'

export type CheckboxProps = ElementProps<'span', 'ref' | 'onChange'> & {
  rootProps?: ElementProps<'label'>
  size?: Size
  tone?: Tone
  form?: string
  inputRef?: Ref<HTMLInputElement>
  label: ReactNode
  checked?: boolean
  defaultChecked?: boolean
  onCheckedChange?: (checked: boolean) => void
  readOnly?: boolean
  indeterminate?: boolean
  disabled?: boolean
  name?: string
  required?: boolean
  value?: string
  ref?: Ref<HTMLElement>
}

export function Checkbox({ label, indeterminate, rootProps, className = '', tone, size = 'md', ...props }: CheckboxProps) {
  return <label {...rootProps} className={'dp-setting ' + (rootProps?.className ?? '')}>
    <BaseCheckbox.Root {...props} className={'dp-check ' + className} data-size={size} data-dp-tone={tone} indeterminate={indeterminate}>
      <BaseCheckbox.Indicator className="dp-tick">
        <svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="4.5"
          strokeLinecap="round" strokeLinejoin="round">
          <path d={indeterminate ? 'M6 16h20' : 'M5 15q4 3 8 9Q20 13 29 4'} />
        </svg>
      </BaseCheckbox.Indicator>
    </BaseCheckbox.Root>
    <span>{label}</span>
  </label>
}

'use client'

import { NumberField as Field } from '@base-ui/react/number-field'
import type { Ref } from 'react'
import type { ElementProps, NumericFormat } from './props.js'

export type NumberFieldProps = ElementProps<'div', 'defaultValue' | 'onChange'> & NumericFormat & {
  inputProps?: ElementProps<'input', 'type' | 'value' | 'defaultValue' | 'disabled' | 'readOnly' | 'required' | 'name'>
  incrementLabel?: string
  decrementLabel?: string
  onValueCommitted?: (value: number | null) => void
  form?: string
  required?: boolean
  readOnly?: boolean
  label: string
  name?: string
  min?: number
  max?: number
  step?: number
  value?: number | null
  defaultValue?: number
  onValueChange?: (value: number | null) => void
  disabled?: boolean
  inputRef?: Ref<HTMLInputElement>
}

export function NumberField({ label, inputProps, incrementLabel, decrementLabel, className = '', ...props }: NumberFieldProps) {
  return <Field.Root {...props} className={'dp-number ' + className}>
    <Field.Group className="dp-counter">
      <Field.Decrement aria-label={decrementLabel ?? 'Decrease ' + label}>−</Field.Decrement>
      <Field.Input aria-label={label} {...inputProps} />
      <Field.Increment aria-label={incrementLabel ?? 'Increase ' + label}>+</Field.Increment>
    </Field.Group>
  </Field.Root>
}

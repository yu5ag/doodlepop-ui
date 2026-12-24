'use client'

import { NumberField as Field } from '@base-ui/react/number-field'
import type { Ref } from 'react'
import { useFieldFrame } from './field.js'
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
  hideLabel?: boolean
  error?: string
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

export function NumberField({ label, hideLabel = true, error, inputProps, incrementLabel, decrementLabel, className = '', ...props }: NumberFieldProps) {
  const { id, errorId, describedBy } = useFieldFrame({
    id: inputProps?.id ?? props.id, error, descriptions: [inputProps?.['aria-describedby']],
  })
  const framed = !hideLabel || error !== undefined
  return <Field.Root {...props} id={id} className={(framed ? 'dp-number dp-field ' : 'dp-number ') + className}>
    {!hideLabel && <label htmlFor={id}>{label}</label>}
    <Field.Group className="dp-counter">
      <Field.Decrement aria-label={decrementLabel ?? 'Decrease ' + label}>−</Field.Decrement>
      <Field.Input aria-label={hideLabel ? label : undefined} {...inputProps}
        aria-invalid={error ? true : inputProps?.['aria-invalid']} aria-describedby={describedBy} />
      <Field.Increment aria-label={incrementLabel ?? 'Increase ' + label}>+</Field.Increment>
    </Field.Group>
    {error && <span role="alert" className="dp-error" id={errorId}>{error}</span>}
  </Field.Root>
}

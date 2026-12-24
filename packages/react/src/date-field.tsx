'use client'

import { Input } from '@base-ui/react/input'
import { useField, type FieldProps } from './field.js'

export type DateFieldProps = Omit<FieldProps, 'type' | 'value' | 'defaultValue' | 'min' | 'max' | 'placeholder'> & {
  value?: string
  defaultValue?: string
  min?: string
  max?: string
}

export function DateField(props: DateFieldProps) {
  const { root, input, label, id, error, errorId } = useField(props)
  return <div {...root}>
    <label htmlFor={id}>{label}</label>
    <div className="dp-box dp-date">
      <Input {...input} type="date" />
    </div>
    {error && <span role="alert" className="dp-error" id={errorId}>{error}</span>}
  </div>
}

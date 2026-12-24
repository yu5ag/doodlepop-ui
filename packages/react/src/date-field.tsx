'use client'

import { Input } from '@base-ui/react/input'
import type { ReactNode } from 'react'
import { useField, type FieldProps } from './field.js'

export type DateFieldProps = Omit<FieldProps, 'type' | 'value' | 'defaultValue' | 'min' | 'max' | 'placeholder'> & {
  value?: string
  defaultValue?: string
  min?: string
  max?: string
  icon?: ReactNode
}

export function DateField({ icon, ...props }: DateFieldProps) {
  const { root, input, label, id, error, errorId } = useField(props)
  return <div {...root}>
    <label htmlFor={id}>{label}</label>
    <div className="dp-box dp-date">
      {icon && <span className="dp-prefix" aria-hidden="true">{icon}</span>}
      <Input {...input} type="date" />
    </div>
    {error && <span role="alert" className="dp-error" id={errorId}>{error}</span>}
  </div>
}

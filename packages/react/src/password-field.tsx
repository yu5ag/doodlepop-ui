'use client'

import { Input } from '@base-ui/react/input'
import { Button } from '@base-ui/react/button'
import { useState } from 'react'
import { useField, type FieldProps } from './field.js'

export type PasswordFieldProps = Omit<FieldProps, 'type'> & {
  showLabel?: string
  hideLabel?: string
}

export function PasswordField({ showLabel = 'Show password', hideLabel = 'Hide password',
  autoComplete = 'current-password', ...props }: PasswordFieldProps) {
  const [visible, setVisible] = useState(false)
  const { root, input, label, id, error, errorId } = useField({ autoComplete, ...props })
  return <div {...root}>
    <label htmlFor={id}>{label}</label>
    <div className="dp-box dp-password">
      <Input {...input} type={visible?'text':'password'} />
      <Button type="button" aria-label={visible?hideLabel:showLabel} disabled={input.disabled}
        className="dp-field-action" onClick={()=>setVisible(!visible)}>
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round">
          <path d="M1 12Q12-4 23 12Q12 28 1 12Z"/><circle cx="12" cy="12" r="3"/>
          {visible && <path d="M3 3l18 18"/>}
        </svg>
      </Button>
    </div>
    {error && <span className="dp-error" role="alert" id={errorId}>{error}</span>}
  </div>
}

'use client'

import { Input } from '@base-ui/react/input'
import { mergeProps } from '@base-ui/react/merge-props'
import { useFieldFrame } from './field.js'
import type { ElementProps, SlotProps } from './props.js'

export type TextAreaProps = ElementProps<'textarea'> & {
  label: string
  error?: string
  onValueChange?: (value: string) => void
  rootProps?: ElementProps<'div'>
  inputProps?: SlotProps<'textarea', 'disabled' | 'readOnly' | 'required' | 'name'>
}

export function TextArea({ label, error, rows = 3, value, defaultValue, disabled, onValueChange,
  className, rootProps, inputProps, ...props }: TextAreaProps) {
  const input = mergeProps<'textarea'>({ rows }, props, inputProps)
  const { root, id, errorId, describedBy } = useFieldFrame({
    id: input.id, className, rootProps, error,
    descriptions: [props['aria-describedby'], inputProps?.['aria-describedby']],
  })
  return <div {...root}>
    <label htmlFor={id}>{label}</label>
    <div className="dp-box dp-area">
      <Input id={id} value={value} defaultValue={defaultValue} disabled={disabled} onValueChange={onValueChange}
        render={<textarea {...input} aria-invalid={error ? true : input['aria-invalid']} aria-describedby={describedBy} />} />
    </div>
    {error && <span role="alert" className="dp-error" id={errorId}>{error}</span>}
  </div>
}

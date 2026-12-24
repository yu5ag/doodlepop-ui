'use client'

import { useId } from 'react'
import { mergeProps } from '@base-ui/react/merge-props'
import type { ElementProps, SlotProps } from './props.js'

export type FieldProps = ElementProps<'input', 'size'> & {
  label: string
  error?: string
  onValueChange?: (value: string) => void
  rootProps?: ElementProps<'div'>
  inputProps?: SlotProps<'input', 'type' | 'disabled' | 'readOnly' | 'required' | 'name'>
}

type FieldParts = {
  root: ElementProps<'div'>
  input: ElementProps<'input'> & Pick<FieldProps, 'onValueChange'>
  label: string
  id: string
  error: string | undefined
  errorId: string
}

export function useField({ error, label, className = '', rootProps, inputProps, onValueChange, ...props }: FieldProps): FieldParts {
  const uid = useId()
  const input = mergeProps<'input'>(props, inputProps)
  const id = input.id ?? uid
  const errorId = uid + '-error'
  const descriptions = [props['aria-describedby'], inputProps?.['aria-describedby'], error && errorId]
    .filter(Boolean).join(' ') || undefined
  return {
    root: { ...rootProps, className: ['dp-field', className, rootProps?.className].filter(Boolean).join(' ') },
    input: { ...input, id, ...(onValueChange && { onValueChange }), 'aria-invalid': error ? true : input['aria-invalid'], 'aria-describedby': descriptions },
    label, id, error, errorId,
  }
}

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

type FrameOptions = {
  id: string | undefined
  className?: string | undefined
  rootProps?: ElementProps<'div'> | undefined
  error: string | undefined
  descriptions: readonly (string | undefined)[]
}

type FieldParts = {
  root: ElementProps<'div'>
  input: ElementProps<'input'> & Pick<FieldProps, 'onValueChange'>
  label: string
  id: string
  error: string | undefined
  errorId: string
}

export function useFieldFrame({ id, className, rootProps, error, descriptions }: FrameOptions) {
  const uid = useId()
  const errorId = uid + '-error'
  const root: ElementProps<'div'> = {
    ...rootProps, className: ['dp-field', className, rootProps?.className].filter(Boolean).join(' '),
  }
  const describedBy = [...descriptions, error && errorId].filter(Boolean).join(' ') || undefined
  return { root, id: id ?? uid, errorId, describedBy }
}

export function useField({ error, label, className, rootProps, inputProps, onValueChange, ...props }: FieldProps): FieldParts {
  const input = mergeProps<'input'>(props, inputProps)
  const { root, id, errorId, describedBy } = useFieldFrame({
    id: input.id, className, rootProps, error,
    descriptions: [props['aria-describedby'], inputProps?.['aria-describedby']],
  })
  return {
    root,
    input: { ...input, id, ...(onValueChange && { onValueChange }), 'aria-invalid': error ? true : input['aria-invalid'], 'aria-describedby': describedBy },
    label, id, error, errorId,
  }
}

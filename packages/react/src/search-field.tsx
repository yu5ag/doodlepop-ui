'use client'

import { Input } from '@base-ui/react/input'
import { Button } from '@base-ui/react/button'
import { mergeProps } from '@base-ui/react/merge-props'
import { useEffect, useImperativeHandle, useRef, useState } from 'react'
import type { ElementProps, SlotProps } from './props.js'

export type SearchFieldProps = ElementProps<'input', 'type' | 'size' | 'value' | 'defaultValue'> & {
  label: string
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  clearLabel?: string
  rootProps?: ElementProps<'div'>
  inputProps?: SlotProps<'input', 'type' | 'disabled' | 'readOnly' | 'required' | 'name'>
}

export function SearchField({ label, value, defaultValue = '', onValueChange, disabled, clearLabel = 'Clear search',
  placeholder = label, className = '', rootProps, inputProps, ref, ...props }: SearchFieldProps) {
  const input = useRef<HTMLInputElement>(null)
  useImperativeHandle(ref, ()=>input.current!, [])
  const [query, setQuery] = useState(defaultValue)
  const text = value ?? query
  const field = mergeProps<'input'>({ 'aria-label': label, placeholder }, props, inputProps)
  useEffect(()=>{
    const form = input.current?.form
    if (!form || value !== undefined) return
    function reset(event: Event) {
      queueMicrotask(()=>{ if (!event.defaultPrevented) setQuery(defaultValue) })
    }
    form.addEventListener('reset', reset)
    return ()=>form.removeEventListener('reset', reset)
  }, [value, defaultValue, field.form])

  function update(next: string) {
    if (value === undefined) setQuery(next)
    onValueChange?.(next)
  }
  function clear() {
    update('')
    input.current?.focus()
  }
  return <div {...rootProps} className={['dp-box dp-search', className, rootProps?.className].filter(Boolean).join(' ')}>
    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" fill="none">
      <circle cx="10" cy="10" r="7" /><path d="m15 15 6 6" />
    </svg>
    <Input {...field} type="search" ref={input} disabled={disabled}
      value={text} onValueChange={update} onKeyDown={event=>{
        field.onKeyDown?.(event)
        if (event.defaultPrevented || field.readOnly) return
        if (event.key !== 'Escape' || !text || event.nativeEvent.isComposing) return
        event.preventDefault()
        event.stopPropagation()
        clear()
      }} />
    {text && !disabled && !field.readOnly && <Button type="button" className="dp-field-action" aria-label={clearLabel} onClick={clear}>×</Button>}
  </div>
}

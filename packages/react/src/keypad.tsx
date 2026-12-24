'use client'

import { useState } from 'react'
import { Button } from './button.js'
import type { ElementProps } from './props.js'
import type { Tone } from './palette.js'

export type KeypadProps = ElementProps<'div', 'defaultValue'> & {
  label?: string
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  decimal?: boolean
  tone?: Tone
  disabled?: boolean
  clearLabel?: string
}

function press(value: string, key: string) {
  if (key === '.') return value.includes('.') ? value : (value || '0') + key
  if (!value || value === '0') return key === '00' ? '0' : key
  return value + key
}

export function Keypad({ label = 'Keypad', value, defaultValue = '', onValueChange, decimal = false, tone = 'paper',
  disabled = false, clearLabel = 'Clear', className = '', ...props }: KeypadProps) {
  const [typed, setTyped] = useState(defaultValue)
  const current = value ?? typed
  function update(next: string) {
    if (value === undefined) setTyped(next)
    if (next !== current) onValueChange?.(next)
  }
  function digit(key: string) {
    return <Button key={key} tone={tone} disabled={disabled} onClick={() => update(press(current, key))}>{key}</Button>
  }
  return <div role="group" aria-label={label} {...props} className={'dp-keypad ' + className}>
    {['7', '8', '9', '4', '5', '6', '1', '2', '3'].map(digit)}
    <Button tone="peach" disabled={disabled} aria-label={clearLabel} onClick={() => update('')}>C</Button>
    {['0', decimal ? '.' : '00'].map(digit)}
  </div>
}

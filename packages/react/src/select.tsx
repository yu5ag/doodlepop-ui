'use client'

import { Select as BaseSelect } from '@base-ui/react/select'
import { mergeProps } from '@base-ui/react/merge-props'
import type { ReactNode, Ref } from 'react'
import { useFieldFrame } from './field.js'
import type { ElementProps, OpenProps, SlotProps } from './props.js'
import type { Tone } from './palette.js'

export type SelectItem = { value: string; label: string; icon?: ReactNode; tone?: Tone; disabled?: boolean }

export type SelectProps = ElementProps<'button', 'value' | 'defaultValue' | 'type'> & OpenProps & {
  label: string
  hideLabel?: boolean
  error?: string
  icon?: ReactNode
  rootProps?: ElementProps<'div'>
  items: readonly SelectItem[]
  placeholder?: string
  value?: string | null
  defaultValue?: string | null
  required?: boolean
  readOnly?: boolean
  autoComplete?: string
  inputRef?: Ref<HTMLInputElement>
  onValueChange?: (value: string | null) => void
  triggerProps?: SlotProps<'button', 'disabled' | 'type' | 'name'>
  align?: 'start' | 'center' | 'end'
  side?: 'top' | 'bottom' | 'left' | 'right'
}

export function Select({ label, hideLabel = true, error, icon, rootProps, items, placeholder = 'Select…', name, form, value, defaultValue,
  inputRef, autoComplete, onValueChange, disabled, readOnly, required, open, defaultOpen, onOpenChange,
  portalContainer, popupProps, triggerProps, align = 'start', side = 'bottom', ...props }: SelectProps) {
  const trigger = mergeProps<'button'>({ className: 'dp-select', 'aria-label': hideLabel ? label : undefined }, props, triggerProps)
  const { root, errorId, describedBy } = useFieldFrame({
    id: trigger.id, rootProps, error,
    descriptions: [props['aria-describedby'], triggerProps?.['aria-describedby']],
  })
  function chosen(current: string | null) {
    const item = items.find(option => option.value === current)
    return item ? <Choice item={item} /> : current ?? placeholder
  }
  const control = <BaseSelect.Trigger {...trigger} aria-invalid={error ? true : trigger['aria-invalid']} aria-describedby={describedBy}>
    {icon && <span className="dp-prefix" aria-hidden="true">{icon}</span>}
    <BaseSelect.Value className="dp-select-value">{chosen}</BaseSelect.Value>
    <BaseSelect.Icon><svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
      <path d="m4 7 6 6 6-6" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg></BaseSelect.Icon>
  </BaseSelect.Trigger>
  const framed = !hideLabel || error !== undefined || rootProps !== undefined
  return <BaseSelect.Root<string> items={items} name={name} form={form} value={value} defaultValue={defaultValue}
    autoComplete={autoComplete} inputRef={inputRef} onValueChange={onValueChange} disabled={disabled}
    readOnly={readOnly} required={required} open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
    {framed ? <div {...root}>
      {!hideLabel && <BaseSelect.Label>{label}</BaseSelect.Label>}
      {control}
      {error && <span role="alert" className="dp-error" id={errorId}>{error}</span>}
    </div> : control}
    <BaseSelect.Portal container={portalContainer}>
      <BaseSelect.Positioner className="dp-float" side={side} align={align} sideOffset={8} alignItemWithTrigger={false}>
        <BaseSelect.Popup {...popupProps} className={'dp-options ' + (popupProps?.className ?? '')}>
          <BaseSelect.List>
            {items.map(item => <BaseSelect.Item key={item.value} value={item.value} label={item.label} disabled={item.disabled}>
              <BaseSelect.ItemText className="dp-select-value"><Choice item={item} /></BaseSelect.ItemText>
              <BaseSelect.ItemIndicator>✓</BaseSelect.ItemIndicator>
            </BaseSelect.Item>)}
          </BaseSelect.List>
        </BaseSelect.Popup>
      </BaseSelect.Positioner>
    </BaseSelect.Portal>
  </BaseSelect.Root>
}

function Choice({ item }: { item: SelectItem }) {
  return <>
    {(item.icon != null || item.tone) && <span className="dp-stamp" data-size="sm" data-dp-tone={item.tone} aria-hidden="true">{item.icon}</span>}
    <span>{item.label}</span>
  </>
}

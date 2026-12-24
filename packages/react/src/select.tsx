'use client'

import { Select as BaseSelect } from '@base-ui/react/select'
import { mergeProps } from '@base-ui/react/merge-props'
import type { Ref } from 'react'
import type { ElementProps, OpenProps, SlotProps } from './props.js'

export type SelectProps = ElementProps<'button', 'value' | 'defaultValue' | 'type'> & OpenProps & {
  label: string
  items: readonly { value: string; label: string; disabled?: boolean }[]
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

export function Select({ label, items, placeholder = 'Select…', name, form, value, defaultValue,
  inputRef, autoComplete, onValueChange, disabled, readOnly, required, open, defaultOpen, onOpenChange,
  portalContainer, popupProps, triggerProps, align = 'start', side = 'bottom', ...props }: SelectProps) {
  const trigger = mergeProps<'button'>({ className: 'dp-select', 'aria-label': label }, props, triggerProps)
  return <BaseSelect.Root<string> items={items} name={name} form={form} value={value} defaultValue={defaultValue}
    autoComplete={autoComplete} inputRef={inputRef} onValueChange={onValueChange} disabled={disabled}
    readOnly={readOnly} required={required} open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
    <BaseSelect.Trigger {...trigger}>
      <BaseSelect.Value placeholder={placeholder} />
      <BaseSelect.Icon><svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
        <path d="m4 7 6 6 6-6" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg></BaseSelect.Icon>
    </BaseSelect.Trigger>
    <BaseSelect.Portal container={portalContainer}>
      <BaseSelect.Positioner className="dp-float" side={side} align={align} sideOffset={8} alignItemWithTrigger={false}>
        <BaseSelect.Popup {...popupProps} className={'dp-options ' + (popupProps?.className ?? '')}>
          <BaseSelect.List>
            {items.map(item => <BaseSelect.Item key={item.value} value={item.value} disabled={item.disabled}>
              <BaseSelect.ItemText>{item.label}</BaseSelect.ItemText>
              <BaseSelect.ItemIndicator>✓</BaseSelect.ItemIndicator>
            </BaseSelect.Item>)}
          </BaseSelect.List>
        </BaseSelect.Popup>
      </BaseSelect.Positioner>
    </BaseSelect.Portal>
  </BaseSelect.Root>
}

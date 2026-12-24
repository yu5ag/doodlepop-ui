'use client'

import { Radio } from '@base-ui/react/radio'
import { RadioGroup } from '@base-ui/react/radio-group'
import type { ReactNode } from 'react'
import type { ElementProps, Size } from './props.js'
import type { Tone } from './palette.js'
import { useSelection } from './selection.js'

export type SegmentedControlProps = ElementProps<'div', 'defaultValue'> & {
  label: string
  items: readonly { value: string; label: string; icon?: ReactNode; disabled?: boolean }[]
  value?: string | null
  defaultValue?: string
  onValueChange?: (value: string) => void
  hideLabels?: boolean
  size?: Size
  tone?: Tone
  disabled?: boolean
}

export function SegmentedControl({ label, items, value, defaultValue, onValueChange, hideLabels = false,
  size = 'md', tone = 'lemon', className = '', ...props }: SegmentedControlProps) {
  const { active, select } = useSelection(items, value, defaultValue, next=>{
    if (next !== null) onValueChange?.(next)
  })
  const index = items.findIndex(item=>item.value === active)
  const thumb: ElementProps<'span'> = { style: { '--dp-index': index, '--dp-count': items.length } }
  return <RadioGroup<string | null> aria-label={label} {...props} className={'dp-segments ' + className}
    data-size={size} data-dp-tone={tone} value={active} onValueChange={select}>
    {index >= 0 && <span {...thumb} className="dp-segment-thumb" aria-hidden="true" />}
    {items.map(item=>{
      const iconOnly = hideLabels && item.icon != null
      return <Radio.Root key={item.value} className="dp-segment" value={item.value} disabled={item.disabled}
        aria-label={iconOnly ? item.label : undefined}>
        {item.icon != null && <span className="dp-segment-icon" aria-hidden="true">{item.icon}</span>}
        {!iconOnly && <span>{item.label}</span>}
      </Radio.Root>
    })}
  </RadioGroup>
}

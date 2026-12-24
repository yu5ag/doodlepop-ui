'use client'

import { Radio } from '@base-ui/react/radio'
import { RadioGroup as BaseRadioGroup } from '@base-ui/react/radio-group'
import type { ElementProps } from './props.js'
import type { Tone } from './palette.js'

export type RadioGroupProps = ElementProps<'div', 'defaultValue'> & {
  orientation?: 'horizontal' | 'vertical'
  tone?: Tone
  form?: string
  readOnly?: boolean
  label: string
  items: readonly { label: string; value: string; disabled?: boolean }[]
  name?: string
  required?: boolean
  disabled?: boolean
  defaultValue?: string
  value?: string
  onValueChange?: (value: string) => void
}

export function RadioGroup({ label, items, orientation = 'vertical', tone, className = '', ...props }: RadioGroupProps) {
  return <BaseRadioGroup<string> aria-label={label} {...props} className={'dp-radios ' + className} aria-orientation={orientation}>
    {items.map(item => <label key={item.value} className="dp-setting">
      <Radio.Root className="dp-radio" data-dp-tone={tone} value={item.value} disabled={item.disabled}>
        <Radio.Indicator />
      </Radio.Root>
      {item.label}
    </label>)}
  </BaseRadioGroup>
}

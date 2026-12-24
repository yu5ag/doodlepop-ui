'use client'

import { Slider as BaseSlider } from '@base-ui/react/slider'
import type { ElementProps, NumericFormat, Size, SlotProps } from './props.js'
import type { Tone } from './palette.js'

export type SliderProps = ElementProps<'div', 'defaultValue'> & NumericFormat & {
  tone?: Tone
  size?: Size
  form?: string
  hideValue?: boolean
  formatValue?: (value: number) => string
  indicatorProps?: SlotProps<'div'>
  thumbProps?: SlotProps<'div', 'onKeyDown' | 'onBlur' | 'onFocus'>
  label: string
  name?: string
  value?: number
  defaultValue?: number
  min?: number
  max?: number
  step?: number
  disabled?: boolean
  onValueChange?: (value: number) => void
  onValueCommitted?: (value: number) => void
}

export function Slider({ label, className = '', size = 'md', hideValue, formatValue, tone, indicatorProps, thumbProps, ...props }: SliderProps) {
  return <BaseSlider.Root<number> {...props} className={'dp-slider ' + className} data-dp-tone={tone} data-size={size}>
    <div className="dp-caption">
      <BaseSlider.Label>{label}</BaseSlider.Label>
      {!hideValue && <BaseSlider.Value>{formatValue && ((_, values)=>formatValue(values[0]!))}</BaseSlider.Value>}
    </div>
    <BaseSlider.Control className="dp-rail">
      <BaseSlider.Track className="dp-track">
        <BaseSlider.Indicator {...indicatorProps} className={'dp-fill ' + (indicatorProps?.className ?? '')} />
        <BaseSlider.Thumb {...thumbProps} className={'dp-knob ' + (thumbProps?.className ?? '')}
          getAriaValueText={formatValue && ((_, value)=>formatValue(value))}>
          <svg aria-hidden="true" viewBox="0 0 44 44" overflow="visible">
            <path d="M20 4q2-5 5 0l5 10 11 2q5 1 1 5l-8 8 1.5 11q1 5-4 2L22 36l-10 5q-5 3-4-2l2-11-8-8q-4-4 1-5l12-1Z"
              stroke="currentColor" strokeWidth="2.8" fill="var(--dp-lemon)" strokeLinejoin="round" />
          </svg>
        </BaseSlider.Thumb>
      </BaseSlider.Track>
    </BaseSlider.Control>
  </BaseSlider.Root>
}

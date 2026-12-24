'use client'

import { Progress as BaseProgress } from '@base-ui/react/progress'
import type { ElementProps, NumericFormat, SlotProps } from './props.js'
import type { Tone } from './palette.js'

export type ProgressProps = ElementProps<'div'> & NumericFormat & {
  label: string
  value: number | null
  min?: number
  max?: number
  tone?: Tone
  hideValue?: boolean
  formatValue?: (value: number | null) => string
  indicatorProps?: SlotProps<'div'>
}

export function Progress({ label, hideValue, formatValue, indicatorProps, tone, className = '', ...props }: ProgressProps) {
  return <BaseProgress.Root {...props} className={'dp-progress ' + className} data-dp-tone={tone}
    getAriaValueText={formatValue && ((_,value)=>formatValue(value))}>
    <div className="dp-caption">
      <BaseProgress.Label>{label}</BaseProgress.Label>
      {!hideValue && <BaseProgress.Value>{formatValue && ((_,value)=>formatValue(value))}</BaseProgress.Value>}
    </div>
    <BaseProgress.Track className="dp-track">
      <BaseProgress.Indicator {...indicatorProps} className={'dp-fill ' + (indicatorProps?.className ?? '')} />
    </BaseProgress.Track>
  </BaseProgress.Root>
}

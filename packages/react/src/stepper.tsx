'use client'

import { Button } from '@base-ui/react/button'
import type { ReactNode } from 'react'
import type { ElementProps, Size, SlotProps } from './props.js'

export type StepperProps = ElementProps<'div'> & {
  label: string
  children: ReactNode
  onPrevious?: (() => void) | undefined
  onNext?: (() => void) | undefined
  previousLabel?: string
  nextLabel?: string
  size?: Size
  valueProps?: SlotProps<'strong'>
}

export function Stepper({ label, children, onPrevious, onNext, previousLabel = 'Previous', nextLabel = 'Next',
  size = 'md', className = '', valueProps, ...props }: StepperProps) {
  // A button that reaches the end stays focusable, so keyboard users keep their place.
  return <div role="group" aria-label={label} {...props} className={'dp-stepper ' + className} data-size={size}>
    <Button type="button" className="dp-field-action" aria-label={previousLabel} disabled={!onPrevious}
      focusableWhenDisabled onClick={onPrevious}><Chevron path="m13 3-7 7 7 7" /></Button>
    <strong aria-live="polite" {...valueProps}>{children}</strong>
    <Button type="button" className="dp-field-action" aria-label={nextLabel} disabled={!onNext}
      focusableWhenDisabled onClick={onNext}><Chevron path="m7 3 7 7-7 7" /></Button>
  </div>
}

function Chevron({ path }: { path: string }) {
  return <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
    <path d={path} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
}

'use client'

import { Button } from '@base-ui/react/button'
import { useRender } from '@base-ui/react/use-render'
import type { MouseEventHandler, ReactNode, Ref } from 'react'
import type { ElementProps } from './props.js'
import type { Tone } from './palette.js'

export type ListRowProps = ElementProps<'div', 'title' | 'rel' | 'onClick' | 'ref'> & {
  title: ReactNode
  description?: ReactNode
  leading?: ReactNode
  trailing?: ReactNode
  chevron?: boolean
  selected?: boolean
  tone?: Tone
  align?: 'center' | 'start'
  disabled?: boolean
  href?: string
  target?: string
  rel?: string
  onClick?: MouseEventHandler<HTMLElement>
  ref?: Ref<HTMLElement>
}

// An empty string or a failed && leaves no gap behind.
function filled(node: ReactNode) {
  return node != null && node !== '' && typeof node !== 'boolean'
}

export function ListRow({ title, description, leading, trailing, chevron = false, selected = false, tone = 'lemon',
  align = 'center', disabled = false, href, target, rel, className = '', ref, ...props }: ListRowProps) {
  function element() {
    if (href && !disabled) return <a href={href} target={target} rel={rel} />
    if (href || props.onClick) return <Button type="button" disabled={disabled} />
    return <div />
  }
  return useRender({
    render: element(),
    ref,
    props: {
      'aria-current': selected ? 'true' : undefined,
      ...props,
      className: 'dp-row ' + className,
      'data-dp-tone': tone,
      'data-align': align,
      'data-disabled': disabled ? '' : undefined,
      children: <>
        {filled(leading) && <span className="dp-row-slot">{leading}</span>}
        <span className="dp-row-text">
          <span>{title}</span>
          {filled(description) && <small>{description}</small>}
        </span>
        {filled(trailing) && <span className="dp-row-slot">{trailing}</span>}
        {chevron && <svg className="dp-row-chevron" width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
          <path d="m7 3 7 7-7 7" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>}
      </>,
    },
  })
}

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
  disabled?: boolean
  href?: string
  target?: string
  rel?: string
  onClick?: MouseEventHandler<HTMLElement>
  ref?: Ref<HTMLElement>
}

export function ListRow({ title, description, leading, trailing, chevron = false, selected = false, tone = 'lemon',
  disabled = false, href, target, rel, className = '', ref, ...props }: ListRowProps) {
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
      'data-disabled': disabled ? '' : undefined,
      children: <>
        {leading != null && <span className="dp-row-slot">{leading}</span>}
        <span className="dp-row-text">
          <span>{title}</span>
          {description != null && <small>{description}</small>}
        </span>
        {trailing != null && <span className="dp-row-slot">{trailing}</span>}
        {chevron && <svg className="dp-row-chevron" width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
          <path d="m7 3 7 7-7 7" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>}
      </>,
    },
  })
}

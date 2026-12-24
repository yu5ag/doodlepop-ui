'use client'

import type { ElementProps } from './props.js'

export type SkeletonProps = ElementProps<'span'> & {
  shape?: 'text' | 'block' | 'circle'
  lines?: number
  width?: number | string
  height?: number | string
}

export function Skeleton({ shape = 'text', lines = 1, width, height, className = '', style, ...props }: SkeletonProps) {
  const count = shape === 'text' ? Math.max(1, Math.floor(lines)) : 1
  return <span aria-hidden="true" {...props} className={'dp-skeleton ' + className} data-shape={shape}
    style={{ width, height, ...style }}>
    {Array.from({ length: count }, (_, i) => <span key={i} className="dp-bone" />)}
  </span>
}

'use client'

import type { ReactNode } from 'react'
import type { ElementProps, SlotProps } from './props.js'
import type { Tone } from './palette.js'
import { Card } from './card.js'

export type StatCardProps = ElementProps<'div'> & {
  label: ReactNode
  value: ReactNode
  icon?: ReactNode
  detail?: ReactNode
  tone?: Tone
  valueProps?: SlotProps<'strong'>
}

export function StatCard({ label, value, icon, detail, tone = 'lemon', className = '', valueProps, ...props }: StatCardProps) {
  return <Card {...props} tone={tone} className={'dp-stat ' + className}>
    <span>{icon}{label}</span>
    <strong {...valueProps}>{value}</strong>
    {detail != null && <small>{detail}</small>}
  </Card>
}

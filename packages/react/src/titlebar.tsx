'use client'

import { Dialog } from '@base-ui/react/dialog'
import type { ReactNode } from 'react'
import { Band } from './band.js'
import type { Tone } from './palette.js'

export type TitlebarProps = { title: ReactNode; closeLabel: string; tone: Tone | undefined }

export function Titlebar({ title, closeLabel, tone }: TitlebarProps) {
  const bar = <div className="dp-titlebar">
    <Dialog.Title className="dp-title">{title}</Dialog.Title>
    <Dialog.Close className="dp-close" aria-label={closeLabel}>
      <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
        <path d="m4 4 12 12M16 4 4 16" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      </svg>
    </Dialog.Close>
  </div>
  if (!tone) return bar
  return <Band tone={tone} className="dp-heading">{bar}</Band>
}

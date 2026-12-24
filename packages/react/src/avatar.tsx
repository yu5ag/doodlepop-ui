'use client'

import { Avatar as BaseAvatar } from '@base-ui/react/avatar'
import type { ReactNode } from 'react'
import type { ElementProps } from './props.js'
import type { Tone } from './palette.js'

export type AvatarProps = ElementProps<'span'> & {
  name: string
  src?: string
  fallback?: ReactNode
  portrait?: 'cat' | 'rabbit' | 'frog' | 'bear'
  size?: number
  tone?: Tone
}

export function Avatar({ name, src, fallback, portrait, size = 56, tone = 'lilac', className = '', style, ...props }: AvatarProps) {
  const initials = name.trim().split(/\s+/).slice(0, 2).map(word => Array.from(word)[0]).join('').toUpperCase()
  return <BaseAvatar.Root role="img" aria-label={name} {...props} className={'dp-avatar ' + className} data-dp-tone={tone}
    style={{ width: size, height: size, fontSize: size * 0.38, ...style }}>
    {src && <BaseAvatar.Image src={src} alt="" />}
    <BaseAvatar.Fallback className="dp-avatar-fallback">{fallback ?? (portrait ? <Portrait kind={portrait} /> : initials)}</BaseAvatar.Fallback>
  </BaseAvatar.Root>
}

function Portrait({ kind }: { kind: NonNullable<AvatarProps['portrait']> }) {
  return <svg className="dp-portrait" aria-hidden="true" viewBox="0 0 80 80" stroke="var(--dp-ink)" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" fill="var(--dp-paper)">
    {kind === 'cat' && <path fill="#ffb454" d="M8 63Q4 51 12 37L14 13Q16 5 33 25L46 26Q67 4 67 17L70 41Q82 70 56 83L21 82Z" />}
    {kind === 'rabbit' && <path d="M14 70Q6 51 26 39C4 0 34-8 37 34H44C45-10 73 2 56 39Q85 62 53 84L21 80Z" />}
    {kind === 'frog' && <path fill="#8fe585" d="M15 39C6 16 33 9 39 27Q45 27 46 27C55 7 79 22 68 43Q86 67 56 84H23Q-5 69 15 39Z" />}
    {kind === 'bear' && <path fill="#cb9aff" d="M14 34C-9 10 28 0 31 24Q41 21 50 26C57 1 91 20 67 38Q86 68 54 85H26Q-5 68 14 34Z" />}
    <g fill="var(--dp-ink)" stroke="none">
      <ellipse cx="27" cy={kind === 'frog'?31:48} rx="3" ry="5.2" />
      <ellipse cx="54" cy={kind === 'frog'?32:48} rx="3" ry="5.2" />
      <g fill="#ff7e89"><ellipse cx="18" cy="57" rx="6" ry="3.5" /><ellipse cx="63" cy="57" rx="6" ry="3.5" /></g>
    </g>
    {kind === 'cat' ? <path fill="none" d="M33 59q4 5 8-2q4 7 8 2m-10-5h4l-2 2zM3 52l8 2M3 64l9-3m56-6 10-2m-10 9 10 3" /> :
      <path d={kind === 'frog'?'M23 48q17 20 35 1':'M33 57q9 11 16 0'} fill="none" />}
  </svg>
}

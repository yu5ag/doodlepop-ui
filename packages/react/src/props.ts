import type { ComponentPropsWithRef, CSSProperties, JSX, RefObject } from 'react'
import type { Tone } from './palette.js'

export type Size = 'sm' | 'md' | 'lg'
export type DoodleStyle = CSSProperties | (CSSProperties & { [key: `--dp-${string}`]: string | number | undefined })

export type ElementProps<Tag extends keyof JSX.IntrinsicElements, Exclude extends string = never> =
  Omit<ComponentPropsWithRef<Tag>, Exclude | 'children' | 'dangerouslySetInnerHTML' | 'style'> & {
    style?: DoodleStyle | undefined
    [key: `data-${string}`]: string | number | boolean | undefined
  }

export type SlotProps<Tag extends keyof JSX.IntrinsicElements, Exclude extends string = never> =
  ElementProps<Tag, Exclude | 'ref' | 'value' | 'defaultValue' | 'checked' | 'defaultChecked'>

export type OpenProps = {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  portalContainer?: HTMLElement | ShadowRoot | RefObject<HTMLElement | ShadowRoot | null> | null
  popupProps?: SlotProps<'div'>
}

export type FocusTarget = boolean | RefObject<HTMLElement | null>
  | ((interaction: 'mouse' | 'touch' | 'pen' | 'keyboard' | '') => boolean | HTMLElement | null | void)

export type ModalProps = ElementProps<'div', 'title'> & OpenProps & {
  tone?: Tone
  backdropProps?: SlotProps<'div'>
  initialFocus?: FocusTarget
  finalFocus?: FocusTarget
}

export type NumericFormat = {
  format?: Intl.NumberFormatOptions
  locale?: Intl.LocalesArgument
}

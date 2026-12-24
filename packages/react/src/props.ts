import type { ComponentPropsWithRef, CSSProperties, JSX, RefObject } from 'react'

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

export type ModalProps = ElementProps<'div', 'title'> & OpenProps & {
  backdropProps?: SlotProps<'div'>
  initialFocus?: boolean | RefObject<HTMLElement | null>
  finalFocus?: boolean | RefObject<HTMLElement | null>
}

export type NumericFormat = {
  format?: Intl.NumberFormatOptions
  locale?: Intl.LocalesArgument
}

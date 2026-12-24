'use client'

import { Navigation, type NavigationProps } from './navigation.js'
import type { OpenProps } from './props.js'

export type SideMenuProps = Omit<NavigationProps, 'labelVisibility'> & {
  labelVisibility?: 'auto' | 'always' | 'selected' | 'hidden' | 'fit'
  portalContainer?: OpenProps['portalContainer']
}

export function SideMenu({ className = '', labelVisibility = 'auto', ...props }: SideMenuProps) {
  const hints = labelVisibility !== 'auto' && labelVisibility !== 'always'
  return <Navigation {...props} labelVisibility={labelVisibility} hints={hints} className={'dp-side-menu ' + className} />
}

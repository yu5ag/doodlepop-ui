'use client'

import { Navigation, type NavigationProps } from './navigation.js'

export type SideMenuProps = NavigationProps

export function SideMenu({ className = '', ...props }: SideMenuProps) {
  return <Navigation {...props} className={'dp-side-menu ' + className} />
}

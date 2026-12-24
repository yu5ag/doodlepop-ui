'use client'

import { Navigation, type NavigationProps } from './navigation.js'

export type BottomNavProps = NavigationProps

export function BottomNav({ className = '', ...props }: BottomNavProps) {
  return <Navigation {...props} className={'dp-bottom-nav ' + className} />
}

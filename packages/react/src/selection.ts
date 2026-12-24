'use client'

import { useEffect, useRef, useState } from 'react'

type Choice = { value: string; disabled?: boolean }

export function useSelection(items: readonly Choice[], value: string | null | undefined,
  defaultValue: string | null | undefined, onChange: (value: string | null) => void) {
  const first = items.find(item=>!item.disabled)?.value
  const [selected,setSelected] = useState(defaultValue)
  const controlled = value !== undefined
  const current = controlled ? value : selected
  const valid = items.some(item=>item.value === current && !item.disabled)
  // Keep explicit null distinct from a temporarily empty list.
  const fallback = controlled || current === null ? null : first ?? null
  const active = valid && current !== undefined ? current : fallback
  const previous = useRef(active)
  useEffect(()=>{
    if (!controlled && selected !== null && selected !== (active ?? undefined)) setSelected(active ?? undefined)
    const changed = previous.current !== active
    previous.current = active
    if (!controlled && changed) onChange(active)
  }, [active, controlled, selected, onChange])

  function select(next: string | null) {
    if (!controlled) {
      previous.current = next
      setSelected(next)
    }
    onChange(next)
  }
  return { active, select }
}

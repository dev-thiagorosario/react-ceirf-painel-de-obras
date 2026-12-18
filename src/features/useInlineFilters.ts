import { useSyncExternalStore } from 'react'

const desktop = window.matchMedia('(min-width: 60rem)')

function subscribe(listener: () => void) {
  desktop.addEventListener('change', listener)
  return () => desktop.removeEventListener('change', listener)
}

export function useInlineFilters() {
  return useSyncExternalStore(subscribe, () => desktop.matches)
}

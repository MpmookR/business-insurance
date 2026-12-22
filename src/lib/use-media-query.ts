import { useSyncExternalStore } from 'react'

/**
 * Whether a media query matches, kept up to date as the window changes.
 * Where media queries aren't available, such as in tests, it says yes.
 */
export function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (onChange) => {
      const list = window.matchMedia?.(query)
      list?.addEventListener('change', onChange)
      return () => list?.removeEventListener('change', onChange)
    },
    () => window.matchMedia?.(query).matches ?? true,
  )
}

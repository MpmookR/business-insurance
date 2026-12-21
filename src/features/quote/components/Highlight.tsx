import type { ReactNode } from 'react'

/** A red marker line behind the few words that matter most. */
export function Highlight({ children }: { children: ReactNode }) {
  return (
    // Selected text turns black, as the usual red wouldn't show on red.
    <mark className="bg-red box-decoration-clone px-1 text-white selection:bg-black">
      {children}
    </mark>
  )
}

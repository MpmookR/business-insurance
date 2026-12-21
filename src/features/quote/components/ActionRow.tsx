import type { ReactNode } from 'react'

interface ActionRowProps {
  /** The way back, such as Back or Cancel. Stays on the left. */
  secondary?: ReactNode
  /** The main button, from the middle to the right edge. */
  children: ReactNode
}

/** Keeps the main button in one place. On narrow screens, both fill the width. */
export function ActionRow({ secondary, children }: ActionRowProps) {
  return (
    <div className="flex flex-col-reverse gap-3 md:grid md:grid-cols-2 md:gap-6">
      {secondary && (
        <div className="grid md:justify-self-start">{secondary}</div>
      )}
      <div className="grid md:col-start-2">{children}</div>
    </div>
  )
}

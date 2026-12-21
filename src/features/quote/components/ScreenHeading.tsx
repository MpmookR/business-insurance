import { type ReactNode, useEffect, useRef } from 'react'

/** Takes focus when a screen opens, so screen readers announce the change. */
export function ScreenHeading({
  children,
  autoFocus = true,
}: {
  children: ReactNode
  autoFocus?: boolean
}) {
  const heading = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (autoFocus) heading.current?.focus()
  }, [autoFocus])

  return (
    <h1
      ref={heading}
      tabIndex={-1}
      className="font-serif text-4xl leading-tight font-semibold text-balance outline-none md:text-5xl"
    >
      {children}
    </h1>
  )
}

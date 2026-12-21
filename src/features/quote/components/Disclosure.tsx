import { ChevronDownIcon } from 'lucide-react'
import { type ReactNode, useId, useState } from 'react'

import { cn } from '@/lib/utils'

import { Collapse } from './Collapse'

interface DisclosureProps {
  title: ReactNode
  heading: 'h2' | 'h3'
  /** Replaces the heading's default size and weight. */
  headingClassName?: string
  className?: string
  children: ReactNode
}

/** A heading that opens and closes what's under it. */
export function Disclosure({
  title,
  heading: Heading,
  headingClassName,
  className,
  children,
}: DisclosureProps) {
  const id = useId()
  const [isOpen, setIsOpen] = useState(false)
  return (
    <div className={className}>
      <Heading
        className={
          headingClassName ??
          (Heading === 'h2' ? 'text-lg font-semibold' : 'font-medium')
        }
      >
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={id}
          onClick={() => setIsOpen(!isOpen)}
          className="flex min-h-11 w-full cursor-pointer items-center justify-between gap-4 rounded-lg text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          {title}
          <ChevronDownIcon
            aria-hidden
            className={cn(
              'size-5 shrink-0 transition-transform motion-reduce:transition-none',
              isOpen && 'rotate-180',
            )}
          />
        </button>
      </Heading>
      <div id={id}>
        <Collapse isOpen={isOpen}>{children}</Collapse>
      </div>
    </div>
  )
}

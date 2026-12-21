import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

export interface Detail {
  label: string
  value: ReactNode
}

/** Labels beside their values, stacked on a phone. */
export function DetailList({
  details,
  className,
}: {
  details: Detail[]
  className?: string
}) {
  return (
    <dl className={cn('grid gap-3', className)}>
      {details.map(({ label, value }) => (
        <div key={label} className="grid gap-x-6 sm:grid-cols-[14rem_1fr]">
          <dt className="text-muted-foreground">{label}</dt>
          <dd className="font-medium break-words">{value}</dd>
        </div>
      ))}
    </dl>
  )
}

import { CircleAlertIcon } from 'lucide-react'

import { cn } from '@/lib/utils'

export function FieldError({
  id,
  message,
  className,
}: {
  id: string
  message?: string
  className?: string
}) {
  if (!message) return null
  return (
    <p id={id} className={cn('flex items-start gap-2 text-red', className)}>
      <CircleAlertIcon aria-hidden className="mt-1 size-4 shrink-0" />
      {message}
    </p>
  )
}

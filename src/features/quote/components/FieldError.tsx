import { CircleAlertIcon } from 'lucide-react'

export function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null
  return (
    <p id={id} className="flex items-start gap-2 text-red">
      <CircleAlertIcon aria-hidden className="mt-1 size-4 shrink-0" />
      {message}
    </p>
  )
}

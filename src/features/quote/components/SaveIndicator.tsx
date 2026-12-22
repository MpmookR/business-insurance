import { CheckIcon, type LucideIcon, TriangleAlertIcon } from 'lucide-react'

import type { SaveStatus } from '../state/use-autosave'

const looks: Record<SaveStatus, { label: string; Icon: LucideIcon }> = {
  empty: { label: 'Answers save as you go', Icon: CheckIcon },
  saved: { label: 'Saved', Icon: CheckIcon },
  failed: { label: 'Couldn’t save', Icon: TriangleAlertIcon },
}

/** Stays still while the customer types. It only changes when saving fails. */
export function SaveIndicator({ status }: { status: SaveStatus }) {
  const { label, Icon } = looks[status]
  return (
    <p
      role="status"
      className="flex items-center gap-2 text-sm text-muted-foreground"
    >
      <Icon aria-hidden className="size-4" />
      {label}
    </p>
  )
}

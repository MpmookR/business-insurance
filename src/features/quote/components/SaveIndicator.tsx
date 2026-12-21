import {
  CheckIcon,
  LoaderCircleIcon,
  type LucideIcon,
  TriangleAlertIcon,
} from 'lucide-react'
import { motion } from 'motion/react'

import { cn } from '@/lib/utils'

import type { SaveStatus } from '../state/use-autosave'

const looks: Record<
  Exclude<SaveStatus, 'empty'>,
  { label: string; Icon: LucideIcon; iconClass?: string }
> = {
  saving: {
    label: 'Saving…',
    Icon: LoaderCircleIcon,
    iconClass: 'animate-spin',
  },
  saved: { label: 'Saved', Icon: CheckIcon },
  failed: { label: 'Couldn’t save', Icon: TriangleAlertIcon },
}

export function SaveIndicator({ status }: { status: SaveStatus }) {
  const look = status === 'empty' ? null : looks[status]
  return (
    <div>
      {look && (
        <p
          aria-hidden
          className="flex items-center gap-2 text-muted-foreground"
        >
          <motion.span
            key={status}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            <look.Icon className={cn('size-4', look.iconClass)} />
          </motion.span>
          {look.label}
        </p>
      )}
      {/* Announces only the result, so it doesn't talk over typing. */}
      <p role="status" className="sr-only">
        {status === 'saving' ? '' : look?.label}
      </p>
    </div>
  )
}

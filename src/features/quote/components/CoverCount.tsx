import { CircleCheckIcon } from 'lucide-react'
import { useWatch } from 'react-hook-form'

import { cn } from '@/lib/utils'

import type { Answers } from '../model/answers'

/** Turns green with a tick once there's something to celebrate. */
export function CoverCount() {
  const [liability, equipment] = useWatch<Answers, ['liability', 'equipment']>({
    name: ['liability', 'equipment'],
  })
  const count = Number(liability) + Number(equipment)
  return (
    <p
      aria-live="polite"
      className={cn(
        'flex min-h-11 w-fit items-center gap-2 rounded-full px-4 text-lg font-semibold',
        count > 0 ? 'bg-green-light text-green-dark' : 'border',
      )}
    >
      {count > 0 && (
        <CircleCheckIcon
          aria-hidden
          className="size-6 fill-green text-green-light"
        />
      )}
      {count === 1 ? '1 cover selected' : `${count} covers selected`}
    </p>
  )
}

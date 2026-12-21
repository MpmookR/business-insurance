import { useWatch } from 'react-hook-form'

import type { Answers } from '../model/answers'

export function CoverCount() {
  const [liability, equipment] = useWatch<Answers, ['liability', 'equipment']>({
    name: ['liability', 'equipment'],
  })
  const count = Number(liability) + Number(equipment)
  return (
    <p aria-live="polite" className="text-lg font-semibold">
      {count === 1 ? '1 cover selected' : `${count} covers selected`}
    </p>
  )
}

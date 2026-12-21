import { CheckIcon } from 'lucide-react'
import { useFormContext } from 'react-hook-form'

import type { Answers } from '../model/answers'
import { coverDetails } from '../model/cover-details'
import { CoverDetailsDialog } from './CoverDetailsDialog'
import { CoverFigure } from './CoverFigure'

interface CoverCardProps {
  name: 'liability' | 'equipment'
  image: string
  protects: string
  term: string
  situation: string
  explanation: string
  limit: string
}

/** Leads with what matters to the owner, then gives the insurance term. */
export function CoverCard({
  name,
  image,
  protects,
  term,
  situation,
  explanation,
  limit,
}: CoverCardProps) {
  const { register } = useFormContext<Answers>()
  const { limitNote, excess } = coverDetails[name]

  return (
    <div className="relative grid">
      <label className="group flex cursor-pointer flex-col overflow-hidden rounded-xl border bg-white transition-shadow has-checked:shadow-hard has-focus-visible:ring-3 has-focus-visible:ring-ring/50">
        {/* Decorative: the text below says everything the picture does. */}
        <img
          src={image}
          alt=""
          className="aspect-video w-full border-b object-cover"
        />
        <span className="flex grow flex-col gap-4 p-6">
          <span className="flex items-start justify-between gap-4">
            <span id={`${name}-name`} className="grid gap-1">
              <span className="font-serif text-2xl font-semibold">
                {protects}
              </span>
              <span className="font-medium">{term}</span>
            </span>
            <span className="flex items-center gap-2">
              <span aria-hidden className="hidden group-has-checked:inline">
                Selected
              </span>
              <input
                type="checkbox"
                className="peer sr-only"
                aria-labelledby={`${name}-name`}
                aria-describedby={`${name}-details`}
                {...register(name, { deps: ['liability', 'equipment'] })}
              />
              <span
                aria-hidden
                className="grid size-8 place-items-center rounded-full border bg-white text-transparent peer-checked:bg-green peer-checked:text-white"
              >
                <CheckIcon className="size-5" />
              </span>
            </span>
          </span>
          <span id={`${name}-details`} className="flex grow flex-col gap-4">
            <span className="rounded-lg bg-green-light px-4 py-3 font-medium">
              {situation}
            </span>
            <span className="text-muted-foreground">{explanation}</span>
            <span className="border-t pt-4">
              <CoverFigure
                label="Cover limit"
                amount={limit}
                note={limitNote}
              />
            </span>
            {excess && (
              <span className="border-t pt-4">
                <CoverFigure {...excess} />
              </span>
            )}
          </span>
        </span>
      </label>
      {/* Outside the label, so opening it never ticks the box. */}
      <CoverDetailsDialog
        details={coverDetails[name]}
        image={image}
        limit={limit}
        className="absolute top-4 right-4"
      />
    </div>
  )
}

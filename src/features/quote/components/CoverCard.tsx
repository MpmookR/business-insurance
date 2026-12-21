import { CheckIcon } from 'lucide-react'
import { useFormContext } from 'react-hook-form'

import type { Photo } from '../assets/cover-photos'

import type { Answers } from '../model/answers'
import { coverDetails } from '../model/cover-details'
import { CoverDetailsDialog } from './CoverDetailsDialog'
import { CoverFigure } from './CoverFigure'

interface CoverCardProps {
  name: 'liability' | 'equipment'
  photo: Photo
  protects: string
  term: string
  situation: string
  explanation: string
  limit: string
}

/** Leads with what matters to the owner, then gives the insurance term. */
export function CoverCard({
  name,
  photo,
  protects,
  term,
  situation,
  explanation,
  limit,
}: CoverCardProps) {
  const { register } = useFormContext<Answers>()
  const { limitNote, excess } = coverDetails[name]

  return (
    <div className="group relative flex cursor-pointer flex-col overflow-hidden rounded-xl border bg-white transition-shadow has-checked:shadow-hard has-focus-visible:ring-3 has-focus-visible:ring-ring/50">
      {/* Decorative: the text below says everything the picture does. */}
      <img
        {...photo}
        sizes="(min-width: 768px) 360px, 100vw"
        decoding="async"
        alt=""
        className="aspect-video w-full border-b object-cover"
      />
      <div className="flex grow flex-col gap-4 p-6">
        {/* The label stretches over the card, so a tap anywhere selects it. */}
        <label className="flex cursor-pointer items-start justify-between gap-4 after:absolute after:inset-0">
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
              aria-describedby={`${name}-story ${name}-amounts`}
              {...register(name, { deps: ['liability', 'equipment'] })}
            />
            <span
              aria-hidden
              className="grid size-8 place-items-center rounded-full border bg-white text-transparent peer-checked:bg-green peer-checked:text-white"
            >
              <CheckIcon className="size-5" />
            </span>
          </span>
        </label>
        <div id={`${name}-story`} className="grid gap-4">
          <p className="rounded-lg bg-green-light px-4 py-3 font-medium">
            {situation}
          </p>
          <p className="text-muted-foreground">{explanation}</p>
        </div>
        {/* Sits above the stretched label, so opening it never ticks the box. */}
        <CoverDetailsDialog
          details={coverDetails[name]}
          photo={photo}
          limit={limit}
          className="relative z-10 self-start"
        />
        <div id={`${name}-amounts`} className="grid gap-4">
          <div className="border-t pt-4">
            <CoverFigure label="Cover limit" amount={limit} note={limitNote} />
          </div>
          {excess && (
            <div className="border-t pt-4">
              <CoverFigure {...excess} />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

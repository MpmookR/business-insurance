import { CheckIcon } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

import {
  canVisit,
  type Draft,
  isStepDone,
  stages,
  steps,
  type View,
  viewTitles,
} from '../model/steps'

interface StepListProps {
  draft: Draft
  view: View
  onOpen: (view: View) => void
}

const isDone = (draft: Draft, view: View) => {
  if (view === 'quote') return draft.quote.status === 'ready'
  if (view === 'review') return draft.quote.status !== 'idle'
  return isStepDone(draft, view)
}

export function StepList({ draft, view, onOpen }: StepListProps) {
  return (
    <nav aria-label="Progress" className="hidden lg:block">
      <ol className="grid gap-6">
        {stages.map((stage, index) => {
          const isCurrent = stage.views.includes(view)
          const stageDone =
            stage.views.length > 0 &&
            stage.views.every((item) => isDone(draft, item))
          return (
            <li key={stage.title} className="grid gap-2">
              <p
                className={cn(
                  'flex items-center gap-3 text-lg',
                  isCurrent ? 'font-semibold' : 'text-muted-foreground',
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    'grid size-8 shrink-0 place-items-center rounded-full border text-base',
                    isCurrent && 'bg-lime text-black',
                    stageDone && 'bg-green text-white',
                  )}
                >
                  {stageDone ? <CheckIcon className="size-5" /> : index + 1}
                </span>
                {stage.title}
                {stageDone && <span className="sr-only">, done</span>}
              </p>
              {isCurrent && (
                <ul className="ml-4 grid border-l pl-4">
                  {stage.views.map((item) => (
                    <li key={item}>
                      <Button
                        variant="ghost"
                        className="h-auto min-h-11 w-full justify-start px-3 text-left text-base whitespace-normal disabled:text-muted-foreground disabled:opacity-100"
                        aria-current={item === view ? 'step' : undefined}
                        disabled={!canVisit(draft, item)}
                        onClick={() => onOpen(item)}
                      >
                        <span className={cn(item === view && 'font-semibold')}>
                          {viewTitles[item]}
                        </span>
                        {isDone(draft, item) && (
                          <>
                            <CheckIcon aria-hidden className="text-green" />
                            <span className="sr-only">, done</span>
                          </>
                        )}
                      </Button>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

/** The phone and iPad version of the step list. */
export function StepBar({ view }: { view: View }) {
  const position = view === 'quote' ? steps.length : steps.indexOf(view) + 1
  const stage = stages.find(({ views }) => views.includes(view))
  return (
    <div className="grid gap-2 lg:hidden">
      <p className="flex justify-between gap-4">
        <span className="font-semibold">{stage?.title}</span>
        <span>
          {view === 'quote'
            ? 'Questions done'
            : `Step ${position} of ${steps.length}`}
        </span>
      </p>
      <ProgressBar value={position / steps.length} />
    </div>
  )
}

/** Decorative: the text beside it always says the same thing. */
export function ProgressBar({ value }: { value: number }) {
  return (
    <div
      aria-hidden
      className="h-3 overflow-hidden rounded-full border bg-white"
    >
      <div
        className="h-full origin-left bg-green transition-transform duration-500"
        style={{ transform: `scaleX(${value})` }}
      />
    </div>
  )
}

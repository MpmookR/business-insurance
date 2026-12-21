import { CheckIcon, ChevronDownIcon } from 'lucide-react'
import { type ReactNode, useRef, useState } from 'react'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

import {
  canVisit,
  type Draft,
  stageEntry,
  stages,
  stageStatus,
  type StepStatus,
  type View,
  views,
  viewStatus,
  viewTitles,
} from '../model/steps'
import { Collapse } from './Collapse'

interface StepListProps {
  draft: Draft
  view: View
  onOpen: (view: View) => void
}

const statusText: Record<StepStatus, string> = {
  todo: '',
  done: ', done',
  attention: ', needs attention',
}

/** Only the current stage lists its steps. The others stay folded away. */
export function StepList({ draft, view, onOpen }: StepListProps) {
  return (
    <ol className="grid gap-3">
      {stages.map((stage, index) => {
        const isCurrent = stage.views.includes(view)
        const status = stageStatus(draft, stage, view)
        const entry = stageEntry(draft, stage, view)
        return (
          <li key={stage.title}>
            <StepButton
              className={cn('text-lg', isCurrent && 'font-semibold')}
              // A stage with one screen is that step. Others list theirs below.
              isCurrent={isCurrent && stage.views.length === 1}
              disabled={!entry || !canVisit(draft, entry)}
              onClick={() => entry && onOpen(entry)}
            >
              <StatusCircle
                // The steps below already say what the current stage needs.
                status={
                  isCurrent && status === 'attention' && stage.views.length > 1
                    ? 'todo'
                    : status
                }
                className={cn('size-8 text-base', isCurrent && 'bg-lime')}
              >
                {index + 1}
              </StatusCircle>
              {stage.title}
              <span className="sr-only">{statusText[status]}</span>
            </StepButton>
            <Collapse isOpen={isCurrent && stage.views.length > 1}>
              <ul className="mt-1 ml-6 grid border-l pl-2">
                {stage.views.map((item) => {
                  const itemStatus = viewStatus(draft, item, view)
                  return (
                    <li key={item}>
                      <StepButton
                        className={cn(
                          'text-base',
                          item === view && 'font-semibold',
                        )}
                        isCurrent={item === view}
                        disabled={!canVisit(draft, item)}
                        onClick={() => onOpen(item)}
                      >
                        <StatusCircle
                          status={itemStatus}
                          className="size-5 text-sm"
                        />
                        {viewTitles[item]}
                        <span className="sr-only">
                          {statusText[itemStatus]}
                        </span>
                      </StepButton>
                    </li>
                  )
                })}
              </ul>
            </Collapse>
          </li>
        )
      })}
    </ol>
  )
}

function StepButton({
  isCurrent,
  className,
  ...props
}: {
  isCurrent: boolean
  className?: string
  disabled: boolean
  onClick: () => void
  children: ReactNode
}) {
  return (
    <Button
      variant="ghost"
      aria-current={isCurrent ? 'step' : undefined}
      className={cn(
        'h-auto min-h-11 w-full justify-start gap-3 px-2 text-left whitespace-normal disabled:text-muted-foreground disabled:opacity-100',
        className,
      )}
      {...props}
    />
  )
}

/** Empty, a tick, or "!". The shape changes as well as the colour. */
function StatusCircle({
  status,
  className,
  children,
}: {
  status: StepStatus
  className?: string
  children?: ReactNode
}) {
  return (
    <span
      aria-hidden
      className={cn(
        'grid shrink-0 place-items-center rounded-full border bg-white font-semibold text-black transition-colors',
        className,
        status === 'done' && 'border-green bg-green text-white',
        status === 'attention' && 'bg-amber',
      )}
    >
      {status === 'done' && <CheckIcon className="size-3/4" />}
      {status === 'attention' && '!'}
      {status === 'todo' && children}
    </span>
  )
}

/** The iPad and phone version: a progress bar that opens the same list. */
export function StepBar({ draft, view, onOpen }: StepListProps) {
  const [isOpen, setIsOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const position = views.indexOf(view) + 1
  const stage = stages.find((item) => item.views.includes(view))
  const needsAttention = stages.some(
    (item) => stageStatus(draft, item, view) === 'attention',
  )

  const open = (next: View) => {
    setIsOpen(false)
    toggle.current?.focus()
    onOpen(next)
  }

  return (
    <div className="grid gap-2">
      <Button
        ref={toggle}
        variant="ghost"
        aria-expanded={isOpen}
        aria-controls="step-list"
        className="-mx-2 h-auto min-h-11 justify-start gap-3 px-2 text-base whitespace-normal"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="font-semibold">{stage?.title}</span>
        {needsAttention && (
          <>
            <StatusCircle status="attention" className="size-5 text-sm" />
            <span className="sr-only">, a step needs attention</span>
          </>
        )}
        <span className="ml-auto font-normal">
          Step {position} of {views.length}
        </span>
        <ChevronDownIcon
          aria-hidden
          className={cn('size-5 transition-transform', isOpen && 'rotate-180')}
        />
      </Button>
      <ProgressBar value={position / views.length} />
      <div id="step-list">
        <Collapse isOpen={isOpen}>
          <div className="mt-2 rounded-xl border bg-white p-4">
            <StepList draft={draft} view={view} onOpen={open} />
          </div>
        </Collapse>
      </div>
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

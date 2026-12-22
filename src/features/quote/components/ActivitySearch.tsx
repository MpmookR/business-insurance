import { CheckIcon, SearchIcon } from 'lucide-react'
import { type KeyboardEvent, useId, useState } from 'react'
import { useController, useFormContext } from 'react-hook-form'

import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from '@/components/ui/input-group'
import { cn } from '@/lib/utils'

import {
  type Activity,
  activityLabel,
  searchActivities,
} from '../model/activities'
import type { Answers } from '../model/answers'
import { FieldError } from './FieldError'
import { FieldHeading, fieldInset } from './FieldText'

/** An editable combobox, following the ARIA Authoring Practices pattern. */
export function ActivitySearch({ label }: { label: string }) {
  const { control } = useFormContext<Answers>()
  const {
    field: { value, onChange, onBlur, ref },
    fieldState,
  } = useController({ name: 'activity', control })
  const [query, setQuery] = useState(() => activityLabel(value))
  const [open, setOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)
  const listId = useId()

  const isChosen = value !== '' && query === activityLabel(value)
  const results = searchActivities(isChosen ? '' : query)
  const optionId = (index: number) => `${listId}-${index}`
  const error = fieldState.error?.message

  const close = () => {
    setOpen(false)
    setActiveIndex(-1)
  }

  const choose = (activity: Activity) => {
    onChange(activity.id)
    setQuery(activity.label)
    close()
  }

  const moveTo = (index: number) => {
    const next = (index + results.length) % results.length
    setOpen(true)
    setActiveIndex(next)
    document.getElementById(optionId(next))?.scrollIntoView?.({
      block: 'nearest',
    })
  }

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      moveTo(activeIndex + 1)
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      moveTo(activeIndex === -1 ? results.length - 1 : activeIndex - 1)
    } else if (event.key === 'Enter' && open && activeIndex >= 0) {
      event.preventDefault()
      choose(results[activeIndex])
    } else if (event.key === 'Escape' && open) {
      event.preventDefault()
      close()
    }
  }

  return (
    <div className="grid gap-2">
      <FieldHeading htmlFor="activity" label={label} />
      <div className="relative">
        <InputGroup className="bg-white">
          <InputGroupInput
            id="activity"
            ref={ref}
            role="combobox"
            autoComplete="off"
            placeholder="For example, coffee shop"
            className="text-ellipsis md:text-base"
            aria-expanded={open}
            aria-controls={listId}
            aria-autocomplete="list"
            aria-activedescendant={
              open && activeIndex >= 0 ? optionId(activeIndex) : undefined
            }
            aria-invalid={Boolean(error)}
            aria-describedby={error && 'activity-error'}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              onChange('')
              setActiveIndex(-1)
              setOpen(true)
            }}
            onClick={() => setOpen(true)}
            onKeyDown={handleKeyDown}
            onBlur={() => {
              close()
              onBlur()
            }}
          />
          <InputGroupAddon align="inline-end">
            <SearchIcon aria-hidden className="size-5" />
          </InputGroupAddon>
        </InputGroup>
        <div
          hidden={!open}
          className="absolute inset-x-0 top-full z-10 mt-2 overflow-hidden rounded-lg border bg-white shadow-hard"
        >
          {/* Heights end partway through an option, so it shows there is more. */}
          <ul
            id={listId}
            role="listbox"
            aria-label={label}
            className="max-h-80 overflow-y-auto overscroll-contain px-2 py-3 sm:max-h-76"
          >
            {results.map((activity, index) => (
              <li
                key={activity.id}
                id={optionId(index)}
                role="option"
                aria-selected={activity.id === value}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => choose(activity)}
                onMouseMove={() => setActiveIndex(index)}
                className={cn(
                  'flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-full px-4 py-2',
                  index === activeIndex && 'bg-lime',
                )}
              >
                {activity.label}
                {activity.id === value && (
                  <CheckIcon aria-hidden className="size-5 shrink-0" />
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <FieldError id="activity-error" message={error} className={fieldInset} />
    </div>
  )
}

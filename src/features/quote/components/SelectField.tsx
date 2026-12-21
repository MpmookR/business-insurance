import { ChevronDownIcon } from 'lucide-react'
import { useFormContext } from 'react-hook-form'

import { Label } from '@/components/ui/label'

import type { Answers } from '../model/answers'
import { FieldError } from './FieldError'

interface SelectFieldProps {
  name: 'equipmentAmount'
  label: string
  hint?: string
  options: { value: string; label: string }[]
}

/** A native dropdown, so every browser, keyboard and screen reader already knows it. */
export function SelectField({ name, label, hint, options }: SelectFieldProps) {
  const { register, formState } = useFormContext<Answers>()
  const error = formState.errors[name]?.message
  const hintId = `${name}-hint`
  const errorId = `${name}-error`

  return (
    <div className="grid content-start gap-2">
      <Label htmlFor={name} className="text-base">
        {label}
      </Label>
      {hint && (
        <p id={hintId} className="text-muted-foreground">
          {hint}
        </p>
      )}
      <div className="relative">
        <select
          id={name}
          aria-invalid={Boolean(error)}
          aria-describedby={
            [hint && hintId, error && errorId].filter(Boolean).join(' ') ||
            undefined
          }
          className="h-11 w-full cursor-pointer appearance-none rounded-lg border border-input bg-white pr-12 pl-4 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20"
          {...register(name)}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDownIcon
          aria-hidden
          className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2"
        />
      </div>
      <FieldError id={errorId} message={error} />
    </div>
  )
}

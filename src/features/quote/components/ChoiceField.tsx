import { useFormContext } from 'react-hook-form'

import type { Answers } from '../model/answers'
import { FieldError } from './FieldError'
import { FieldLegend, fieldInset } from './FieldText'

interface ChoiceFieldProps {
  name: 'premises' | 'claims'
  legend: string
  options: { value: string; label: string }[]
}

export function ChoiceField({ name, legend, options }: ChoiceFieldProps) {
  const { register, formState } = useFormContext<Answers>()
  const error = formState.errors[name]?.message
  const errorId = `${name}-error`

  return (
    <fieldset className="grid gap-2" aria-describedby={error && errorId}>
      <FieldLegend>{legend}</FieldLegend>
      {options.map(({ value, label }) => (
        <label
          key={value}
          className="flex min-h-11 cursor-pointer items-center gap-3 rounded-full border bg-white px-4 py-2 has-checked:bg-green-light has-focus-visible:ring-3 has-focus-visible:ring-ring/50"
        >
          <input
            type="radio"
            value={value}
            className="size-5 shrink-0 accent-green outline-none"
            {...register(name)}
          />
          {label}
        </label>
      ))}
      <FieldError id={errorId} message={error} className={fieldInset} />
    </fieldset>
  )
}

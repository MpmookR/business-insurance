import { useFormContext } from 'react-hook-form'

import type { Answers } from '../model/answers'
import { FieldError } from './FieldError'
import { FieldLegend, fieldInset } from './FieldText'

interface ChoiceFieldProps {
  name: 'premises' | 'shopTenure' | 'claims'
  legend: string
  options: { value: string; label: string }[]
}

export function ChoiceField({ name, legend, options }: ChoiceFieldProps) {
  const { register, formState } = useFormContext<Answers>()
  const error = formState.errors[name]?.message
  const errorId = `${name}-error`

  return (
    <fieldset aria-describedby={error && errorId}>
      <FieldLegend>{legend}</FieldLegend>
      {/* Spacing sits on a div: some browsers ignore grid on a fieldset. */}
      <div className="grid gap-3">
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
      </div>
    </fieldset>
  )
}

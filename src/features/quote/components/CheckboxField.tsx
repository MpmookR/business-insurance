import { useFormContext } from 'react-hook-form'

import type { Answers } from '../model/answers'

interface CheckboxFieldProps {
  name: 'notTradingYet'
  label: string
  /** Fields to check again when this one changes. */
  affects?: (keyof Answers)[]
}

export function CheckboxField({ name, label, affects }: CheckboxFieldProps) {
  const { register } = useFormContext<Answers>()
  return (
    <label className="flex min-h-11 cursor-pointer items-center gap-3 rounded-full has-focus-visible:ring-3 has-focus-visible:ring-ring/50">
      <input
        type="checkbox"
        className="size-5 shrink-0 accent-green outline-none"
        {...register(name, { deps: affects })}
      />
      {label}
    </label>
  )
}

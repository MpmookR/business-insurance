import { useFormContext } from 'react-hook-form'

import type { Answers } from '../model/answers'
import { Checkbox } from './Checkbox'
import { fieldInset } from './FieldText'

interface CheckboxFieldProps {
  name: 'notTradingYet'
  label: string
  /** Fields to check again when this one changes. */
  affects?: (keyof Answers)[]
}

export function CheckboxField({ name, label, affects }: CheckboxFieldProps) {
  const { register } = useFormContext<Answers>()
  return (
    <Checkbox
      label={label}
      className={fieldInset}
      {...register(name, { deps: affects })}
    />
  )
}

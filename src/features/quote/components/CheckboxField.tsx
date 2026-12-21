import { useFormContext } from 'react-hook-form'

import type { Answers } from '../model/answers'
import { Checkbox } from './Checkbox'

interface CheckboxFieldProps {
  name: 'notTradingYet'
  label: string
  /** Fields to check again when this one changes. */
  affects?: (keyof Answers)[]
}

export function CheckboxField({ name, label, affects }: CheckboxFieldProps) {
  const { register } = useFormContext<Answers>()
  return <Checkbox label={label} {...register(name, { deps: affects })} />
}

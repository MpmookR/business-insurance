import { useFormContext } from 'react-hook-form'

import { groupThousands } from '@/lib/format'

import type { Answers } from '../model/answers'
import { formatAsTyped } from './format-as-typed'
import { LabelledInput, type LabelledInputProps } from './LabelledInput'

type MoneyAnswer = 'turnover'

interface MoneyFieldProps extends Omit<
  LabelledInputProps,
  'id' | 'name' | 'error' | 'prefix' | 'inputMode'
> {
  name: MoneyAnswer
}

/** An amount in pounds. Commas appear as the customer types: 20000 becomes 20,000. */
export function MoneyField({ name, ...props }: MoneyFieldProps) {
  const { register, formState } = useFormContext<Answers>()
  const field = register(name)

  return (
    <LabelledInput
      id={name}
      error={formState.errors[name]?.message}
      prefix="£"
      inputMode="numeric"
      {...props}
      {...field}
      onChange={formatAsTyped(groupThousands, field.onChange)}
    />
  )
}

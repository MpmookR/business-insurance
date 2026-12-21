import type { ChangeEvent } from 'react'
import { useFormContext } from 'react-hook-form'

import { groupThousands } from '@/lib/format'

import type { Answers } from '../model/answers'
import { LabelledInput, type LabelledInputProps } from './LabelledInput'

type MoneyAnswer = 'equipmentAmount' | 'turnover'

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

  const addCommas = (event: ChangeEvent<HTMLInputElement>) => {
    const input = event.target
    const { text, caret } = groupThousands(
      input.value,
      input.selectionStart ?? input.value.length,
    )
    input.value = text
    if (document.activeElement === input) input.setSelectionRange(caret, caret)
    return field.onChange(event)
  }

  return (
    <LabelledInput
      id={name}
      error={formState.errors[name]?.message}
      prefix="£"
      inputMode="numeric"
      {...props}
      {...field}
      onChange={addCommas}
    />
  )
}

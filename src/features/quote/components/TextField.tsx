import { useFormContext } from 'react-hook-form'

import type { Answers } from '../model/answers'
import { LabelledInput, type LabelledInputProps } from './LabelledInput'

type TextAnswer = Exclude<
  keyof Answers,
  'liability' | 'equipment' | 'notTradingYet'
>

interface TextFieldProps extends Omit<
  LabelledInputProps,
  'id' | 'name' | 'error'
> {
  name: TextAnswer
}

/** A text answer to one of the application's questions. */
export function TextField({ name, ...props }: TextFieldProps) {
  const { register, formState } = useFormContext<Answers>()
  return (
    <LabelledInput
      id={name}
      error={formState.errors[name]?.message}
      {...props}
      {...register(name)}
    />
  )
}

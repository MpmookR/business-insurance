import type { ComponentProps } from 'react'
import { useFormContext } from 'react-hook-form'

import { Input } from '@/components/ui/input'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from '@/components/ui/input-group'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'

import type { Answers } from '../model/answers'
import { FieldError } from './FieldError'

type TextAnswer = Exclude<keyof Answers, 'liability' | 'equipment'>

interface TextFieldProps extends Omit<ComponentProps<'input'>, 'name'> {
  name: TextAnswer
  label: string
  hint?: string
  prefix?: string
}

export function TextField({
  name,
  label,
  hint,
  prefix,
  className,
  ...inputProps
}: TextFieldProps) {
  const { register, formState } = useFormContext<Answers>()
  const error = formState.errors[name]?.message
  const hintId = `${name}-hint`
  const errorId = `${name}-error`

  const controlProps = {
    id: name,
    'aria-invalid': Boolean(error),
    'aria-describedby':
      [hint && hintId, error && errorId].filter(Boolean).join(' ') || undefined,
    ...inputProps,
    ...register(name),
  }

  return (
    <div className={cn('grid content-start gap-2', className)}>
      <Label htmlFor={name} className="text-base">
        {label}
      </Label>
      {hint && (
        <p id={hintId} className="text-muted-foreground">
          {hint}
        </p>
      )}
      {prefix ? (
        <InputGroup className="bg-white">
          <InputGroupAddon className="text-base">{prefix}</InputGroupAddon>
          <InputGroupInput className="md:text-base" {...controlProps} />
        </InputGroup>
      ) : (
        <Input className="bg-white md:text-base" {...controlProps} />
      )}
      <FieldError id={errorId} message={error} />
    </div>
  )
}

import type { ComponentProps } from 'react'

import { Input } from '@/components/ui/input'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from '@/components/ui/input-group'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'

import { FieldError } from './FieldError'

export interface LabelledInputProps extends ComponentProps<'input'> {
  id: string
  label: string
  hint?: string
  prefix?: string
  error?: string
}

/** Keeps a label, hint, input and error tied together for screen readers. */
export function LabelledInput({
  id,
  label,
  hint,
  prefix,
  error,
  className,
  ...inputProps
}: LabelledInputProps) {
  const hintId = `${id}-hint`
  const errorId = `${id}-error`
  const controlProps = {
    id,
    'aria-invalid': Boolean(error),
    'aria-describedby':
      [hint && hintId, error && errorId].filter(Boolean).join(' ') || undefined,
    ...inputProps,
  }

  return (
    <div className={cn('grid content-start gap-2', className)}>
      <Label htmlFor={id} className="text-base">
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

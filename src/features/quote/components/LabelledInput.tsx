import type { ComponentProps, ReactNode } from 'react'

import { Input } from '@/components/ui/input'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from '@/components/ui/input-group'
import { cn } from '@/lib/utils'

import { FieldError } from './FieldError'
import { FieldHeading, fieldInset } from './FieldText'

export interface LabelledInputProps extends ComponentProps<'input'> {
  id: string
  label: string
  hint?: string
  prefix?: string
  /** An icon at the end of the field, such as a card. */
  suffix?: ReactNode
  error?: string
  isLabelHidden?: boolean
  isHintHidden?: boolean
}

/** Keeps a label, hint, input and error tied together for screen readers. */
export function LabelledInput({
  id,
  label,
  hint,
  prefix,
  suffix,
  error,
  isLabelHidden,
  isHintHidden,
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
      <FieldHeading
        htmlFor={id}
        label={label}
        hint={hint}
        hintId={hintId}
        isLabelHidden={isLabelHidden}
        isHintHidden={isHintHidden}
      />
      {prefix || suffix ? (
        <InputGroup className="bg-white">
          {prefix && (
            <InputGroupAddon className="text-base">{prefix}</InputGroupAddon>
          )}
          <InputGroupInput className="md:text-base" {...controlProps} />
          {suffix && (
            <InputGroupAddon align="inline-end">{suffix}</InputGroupAddon>
          )}
        </InputGroup>
      ) : (
        <Input className="bg-white md:text-base" {...controlProps} />
      )}
      <FieldError id={errorId} message={error} className={fieldInset} />
    </div>
  )
}

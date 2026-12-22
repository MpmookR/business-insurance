import type { ComponentProps } from 'react'

import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'

/**
 * Text around a pill-shaped field starts where the field's own text does,
 * at the end of its rounded corner, not at its outer edge.
 */
export const fieldInset = 'px-4'

/** A field's label with its optional hint, kept close together. */
export function FieldHeading({
  htmlFor,
  label,
  hint,
  hintId,
  isLabelHidden = false,
  isHintHidden = false,
}: {
  htmlFor: string
  label: string
  hint?: string
  hintId?: string
  /** Read out but not shown, where a group's heading already says it. */
  isLabelHidden?: boolean
  /** Read out but not shown, where the field shows its format inside. */
  isHintHidden?: boolean
}) {
  const isAllHidden = isLabelHidden && (isHintHidden || !hint)
  return (
    <div className={cn('grid gap-1', fieldInset, isAllHidden && 'sr-only')}>
      <Label
        htmlFor={htmlFor}
        className={cn('text-base', isLabelHidden && 'sr-only')}
      >
        {label}
      </Label>
      {hint && (
        <p
          id={hintId}
          className={cn(
            'text-sm text-muted-foreground',
            isHintHidden && 'sr-only',
          )}
        >
          {hint}
        </p>
      )}
    </div>
  )
}

export function FieldLegend({ className, ...props }: ComponentProps<'legend'>) {
  return (
    <legend
      className={cn('mb-2 font-medium', fieldInset, className)}
      {...props}
    />
  )
}

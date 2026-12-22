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
}: {
  htmlFor: string
  label: string
  hint?: string
  hintId?: string
}) {
  return (
    <div className={cn('grid gap-1', fieldInset)}>
      <Label htmlFor={htmlFor} className="text-base">
        {label}
      </Label>
      {hint && (
        <p id={hintId} className="text-sm text-muted-foreground">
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

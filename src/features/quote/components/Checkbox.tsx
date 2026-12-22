import type { ComponentProps, ReactNode } from 'react'

import { cn } from '@/lib/utils'

interface CheckboxProps extends ComponentProps<'input'> {
  label: ReactNode
}

export function Checkbox({ label, className, ...inputProps }: CheckboxProps) {
  return (
    <label
      className={cn(
        'flex min-h-11 cursor-pointer items-start gap-3 rounded-lg py-2.5 has-focus-visible:ring-3 has-focus-visible:ring-ring/50',
        className,
      )}
    >
      <input
        type="checkbox"
        className="mt-0.5 size-5 shrink-0 accent-green outline-none"
        {...inputProps}
      />
      <span>{label}</span>
    </label>
  )
}

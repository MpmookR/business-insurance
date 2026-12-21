import { type Control, type FieldValues, useWatch } from 'react-hook-form'
import type { ZodType } from 'zod'

/** Whether every answer the schema needs is there and valid, as the customer types. */
export function useIsComplete<T extends FieldValues>(
  control: Control<T>,
  schema: ZodType,
) {
  const values = useWatch({ control })
  return schema.safeParse(values).success
}

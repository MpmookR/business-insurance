import type { ChangeEvent } from 'react'

import type { Typed } from '@/lib/format'

/**
 * Reshapes a field's text as it's typed, such as adding commas, then passes
 * the change on. The cursor stays beside the digit it was after.
 */
export const formatAsTyped =
  (
    format: (text: string, caret: number) => Typed,
    onChange: (event: ChangeEvent<HTMLInputElement>) => unknown,
  ) =>
  (event: ChangeEvent<HTMLInputElement>) => {
    const input = event.target
    const { text, caret } = format(
      input.value,
      input.selectionStart ?? input.value.length,
    )
    input.value = text
    if (document.activeElement === input) input.setSelectionRange(caret, caret)
    return onChange(event)
  }

import { ArrowRightIcon } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { formatPounds } from '@/lib/format'

import type { Quote } from '../model/quote'
import { ActionRow } from './ActionRow'

interface QuoteActionProps {
  quote: Quote
  /** An open edit could change the price, so it has to be settled first. */
  isEditing: boolean
  onRequest: () => void
  onContinue: () => void
}

/** The next step from the quote page. Shown at the top and the bottom. */
export function QuoteAction({
  quote,
  isEditing,
  onRequest,
  onContinue,
}: QuoteActionProps) {
  if (quote.status !== 'idle' && quote.status !== 'ready') return null
  if (isEditing) {
    return (
      <p className="font-semibold">Save or cancel your changes to continue.</p>
    )
  }
  return (
    <ActionRow>
      <Button
        size="lg"
        className="text-base"
        onClick={quote.status === 'ready' ? onContinue : onRequest}
      >
        {quote.status === 'ready'
          ? `Continue at ${formatPounds(quote.monthlyPrice)} a month`
          : 'Get my price'}
        <ArrowRightIcon aria-hidden />
      </Button>
    </ActionRow>
  )
}

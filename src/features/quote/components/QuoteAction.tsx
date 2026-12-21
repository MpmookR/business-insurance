import { ArrowRightIcon } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { formatPounds } from '@/lib/format'

import type { Quote } from '../model/quote'
import type { QuoteHelp } from '../model/quote-help'
import type { QuestionStep } from '../model/steps'

interface QuoteActionProps {
  quote: Quote
  /** An open edit could change the price, so it has to be settled first. */
  isEditing: boolean
  onRequest: () => void
  onContinue: () => void
  /** The way forward when there's no online quote. */
  help: QuoteHelp | null
  onReview: (step: QuestionStep) => void
}

/** The next step from the quote page. Shown at the top and the bottom. */
export function QuoteAction({
  quote,
  isEditing,
  onRequest,
  onContinue,
  help,
  onReview,
}: QuoteActionProps) {
  const needsReview = quote.status === 'unavailable' && help !== null
  if (quote.status !== 'idle' && quote.status !== 'ready' && !needsReview) {
    return null
  }
  if (isEditing) {
    return (
      <p className="font-semibold">Save or cancel your changes to continue.</p>
    )
  }
  if (needsReview) {
    return (
      <Button
        size="lg"
        className="text-base"
        onClick={() => onReview(help.step)}
      >
        {help.action}
        <ArrowRightIcon aria-hidden />
      </Button>
    )
  }
  return (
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
  )
}

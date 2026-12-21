import { type ReactNode, useEffect, useRef } from 'react'

import { Button } from '@/components/ui/button'
import { formatPounds } from '@/lib/format'
import { cn } from '@/lib/utils'

import type { Answers } from '../model/answers'
import type { PreviousPrice, Quote } from '../model/quote'
import { quoteFailure } from '../model/quote-failure'
import { quoteHelp } from '../model/quote-help'
import { Notice } from './Notice'
import { PreviousQuote } from './PreviousQuote'
import { ReadyPrice } from './ReadyPrice'

interface PricePanelProps {
  quote: Quote
  answers: Answers
  previousPrice: PreviousPrice | null
  onRequest: () => void
  /** The next step, when there is one. */
  action: ReactNode
}

/** The top of the quote page: every state of the price, in one place. */
export function PricePanel({ quote, action, ...props }: PricePanelProps) {
  const heading = useRef<HTMLHeadingElement>(null)
  const { title, body, announcement } = describe(quote, props)
  const isWorking = quote.status === 'generating'

  // Brings the price back into view when an edit further down changes it.
  // Scrolls on purpose: iPhone Safari doesn't scroll to a focused heading.
  useEffect(() => {
    if (!isWorking) return
    heading.current?.scrollIntoView?.({ block: 'start' })
    heading.current?.focus({ preventScroll: true })
  }, [isWorking])

  return (
    <section
      aria-labelledby="price-title"
      className={cn(
        'grid gap-4 rounded-xl border p-6 shadow-hard sm:p-8',
        quote.status === 'ready' ? 'bg-lime' : 'bg-white',
      )}
    >
      <h2
        id="price-title"
        ref={heading}
        tabIndex={-1}
        className="scroll-mt-10 font-serif text-2xl font-semibold outline-none"
      >
        {title}
      </h2>
      {body}
      {action}
      <p role="status" className="sr-only">
        {announcement}
      </p>
    </section>
  )
}

interface PanelContent {
  title: string
  body: ReactNode
  announcement?: string
}

function describe(
  quote: Quote,
  {
    answers,
    previousPrice,
    onRequest,
  }: Omit<PricePanelProps, 'quote' | 'action'>,
): PanelContent {
  const outOfDate = previousPrice && <PreviousQuote {...previousPrice} />

  switch (quote.status) {
    case 'idle':
      return {
        title: 'Ready for your price?',
        body: (
          <>
            <p>
              Your price is based on the answers below, so check they’re right.
            </p>
          </>
        ),
      }
    case 'outdated':
    case 'generating': {
      const title = previousPrice
        ? 'Working out your new price'
        : 'Working out your price'
      return {
        title,
        announcement: title,
        body: (
          <>
            <p>This takes a few seconds. Your answers are saved.</p>
            <div
              aria-hidden
              className="h-3 overflow-hidden rounded-full border bg-white"
            >
              <div className="h-full origin-left animate-quote-progress bg-green" />
            </div>
          </>
        ),
      }
    }
    case 'failed': {
      const failure = quoteFailure(quote.reason, answers, previousPrice)
      return {
        title: failure.title,
        announcement: `${failure.title}. You can try again.`,
        body: (
          <>
            <Notice tone="error" title={failure.cause}>
              {failure.reassurance}
            </Notice>
            {previousPrice && failure.nextStep && (
              <PreviousQuote {...previousPrice} note={failure.nextStep} />
            )}
            <Button size="lg" className="text-base" onClick={onRequest}>
              Try again
            </Button>
          </>
        ),
      }
    }
    case 'unavailable': {
      const help = quoteHelp(answers)
      const title = help?.title ?? 'We can’t offer an online quote'
      return {
        title,
        announcement: `${title}.`,
        body: (
          <>
            <Notice title="Why?">
              <ul className="grid gap-1">
                {quote.reasons.map((reason) => (
                  <li key={reason}>{reason}</li>
                ))}
              </ul>
            </Notice>
            {help && <p>{help.advice}</p>}
            {outOfDate}
          </>
        ),
      }
    }
    case 'ready':
      return {
        title: 'Your price',
        announcement: `Your price is ${formatPounds(quote.monthlyPrice)} a month.`,
        body: (
          <ReadyPrice
            monthlyPrice={quote.monthlyPrice}
            answers={answers}
            previousPrice={previousPrice}
          />
        ),
      }
  }
}

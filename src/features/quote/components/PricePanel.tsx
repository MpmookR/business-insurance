import { type ReactNode, useEffect, useRef } from 'react'

import { Button } from '@/components/ui/button'
import { formatPounds } from '@/lib/format'
import { cn } from '@/lib/utils'

import type { Answers } from '../model/answers'
import { countEmployees, type PreviousPrice, type Quote } from '../model/quote'
import { ActionRow } from './ActionRow'
import { Notice } from './Notice'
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
  useEffect(() => {
    if (isWorking) heading.current?.focus()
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
  const outOfDate = previousPrice && <OutOfDatePrice {...previousPrice} />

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
        ? 'Updating your price'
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
            {outOfDate}
          </>
        ),
      }
    }
    case 'failed':
      return {
        title: 'We couldn’t finish your quote',
        announcement: 'We couldn’t finish your quote. You can try again.',
        body: (
          <>
            <Notice tone="error" title="You don’t have an up-to-date price">
              {quote.reason === 'interrupted'
                ? 'The page closed while we were working it out.'
                : 'Something went wrong on our side.'}{' '}
              All your answers are saved, so you can try again now.
            </Notice>
            {outOfDate}
            <ActionRow>
              <Button size="lg" className="text-base" onClick={onRequest}>
                Try again
              </Button>
            </ActionRow>
          </>
        ),
      }
    case 'unavailable':
      return {
        title: 'We can’t price this online',
        announcement: 'We can’t price this online.',
        body: (
          <>
            <Notice title="Why there’s no price">
              <ul className="grid gap-1">
                {quote.reasons.map((reason) => (
                  <li key={reason}>{reason}</li>
                ))}
              </ul>
            </Notice>
            <p>
              Your answers are saved. If something isn’t right, edit it below
              and we’ll check again.
            </p>
            {outOfDate}
          </>
        ),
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

function OutOfDatePrice({ monthlyPrice, employees }: PreviousPrice) {
  return (
    <p>
      Your old price of <s>{formatPounds(monthlyPrice)}</s> a month was for{' '}
      {countEmployees(employees)}. It’s out of date, so you can’t buy at it.
    </p>
  )
}

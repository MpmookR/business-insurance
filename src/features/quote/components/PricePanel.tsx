import { ArrowRightIcon } from 'lucide-react'
import { type ReactNode, useEffect, useRef } from 'react'

import { Button } from '@/components/ui/button'
import { formatDate, formatPounds, policyEndDate } from '@/lib/format'
import { cn } from '@/lib/utils'

import type { Answers } from '../model/answers'
import { countEmployees, type PreviousPrice, type Quote } from '../model/quote'
import { Notice } from './Notice'

interface PricePanelProps {
  quote: Quote
  answers: Answers
  previousPrice: PreviousPrice | null
  onRequest: () => void
}

/** The top of the quote page: every state of the price, in one place. */
export function PricePanel({ quote, ...props }: PricePanelProps) {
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
  { answers, previousPrice, onRequest }: Omit<PricePanelProps, 'quote'>,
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
            <RequestButton onRequest={onRequest} />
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
            <Button
              size="lg"
              className="text-base sm:justify-self-start"
              onClick={onRequest}
            >
              Try again
            </Button>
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
    case 'ready': {
      const employees = Number(answers.employees)
      const price = formatPounds(quote.monthlyPrice)
      const change = previousPrice
        ? quote.monthlyPrice - previousPrice.monthlyPrice
        : 0
      return {
        title: 'Your price',
        announcement: `Your price is ${price} a month.`,
        body: (
          <>
            <div className="flex flex-wrap items-baseline gap-x-8 gap-y-2">
              <p>
                <span className="font-serif text-6xl font-semibold md:text-7xl">
                  {price}
                </span>{' '}
                <span className="text-xl">a month</span>
              </p>
              {previousPrice && change !== 0 && (
                <p className="text-xl">
                  Was <s>{formatPounds(previousPrice.monthlyPrice)}</s> a month
                </p>
              )}
            </div>
            {previousPrice && change !== 0 && (
              <p className="font-semibold">
                {formatPounds(Math.abs(change))} {change > 0 ? 'more' : 'less'}{' '}
                a month, because you now have {countEmployees(employees)}{' '}
                instead of {previousPrice.employees}. Your cover limits are the
                same.
              </p>
            )}
            <p>
              Based on {countEmployees(employees)}. Cover runs from{' '}
              {formatDate(answers.startDate)} to{' '}
              {formatDate(policyEndDate(answers.startDate))}.
            </p>
          </>
        ),
      }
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

export function RequestButton({ onRequest }: { onRequest: () => void }) {
  return (
    <Button
      size="lg"
      className="text-base sm:justify-self-start"
      onClick={onRequest}
    >
      Get my price
      <ArrowRightIcon aria-hidden />
    </Button>
  )
}

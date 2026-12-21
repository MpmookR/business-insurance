import type { ReactNode } from 'react'

import { Button } from '@/components/ui/button'
import { formatDate, formatPounds, policyEndDate } from '@/lib/format'

import { Notice } from '../components/Notice'
import { ScreenHeading } from '../components/ScreenHeading'
import { StockExclusion } from '../components/StockExclusion'
import type { Answers } from '../model/answers'
import {
  EQUIPMENT_EXCESS,
  EQUIPMENT_LIMIT,
  LIABILITY_LIMIT,
} from '../model/quote'
import { useQuote } from '../state/quote-context'

export function QuoteScreen() {
  const { state } = useQuote()
  const { quote, answers } = state

  switch (quote.status) {
    case 'generating':
      return <GeneratingQuote />
    case 'failed':
      return <FailedQuote interrupted={quote.reason === 'interrupted'} />
    case 'unavailable':
      return <UnavailableQuote reasons={quote.reasons} />
    case 'ready':
      return <ReadyQuote answers={answers} monthlyPrice={quote.monthlyPrice} />
    case 'idle':
      return null
  }
}

function GeneratingQuote() {
  return (
    <div className="grid gap-6">
      <ScreenHeading>Working out your price</ScreenHeading>
      <p role="status" className="text-lg text-muted-foreground">
        This takes a few seconds. Your answers are saved.
      </p>
      <div
        aria-hidden
        className="h-3 overflow-hidden rounded-full border bg-white"
      >
        <div className="h-full origin-left animate-quote-progress bg-green" />
      </div>
    </div>
  )
}

function FailedQuote({ interrupted }: { interrupted: boolean }) {
  const { requestQuote, openView } = useQuote()
  return (
    <div className="grid gap-6">
      <ScreenHeading>We couldn’t finish your quote</ScreenHeading>
      <Notice tone="error" title="You don’t have a price yet">
        {interrupted
          ? 'The page closed while we were working it out.'
          : 'Something went wrong on our side.'}{' '}
        All your answers are saved, so you can try again now.
      </Notice>
      <Actions>
        <Button size="lg" className="text-base" onClick={requestQuote}>
          Try again
        </Button>
        <Button
          size="lg"
          variant="outline"
          className="text-base"
          onClick={() => openView('review')}
        >
          Check your answers
        </Button>
      </Actions>
    </div>
  )
}

function UnavailableQuote({ reasons }: { reasons: string[] }) {
  const { openView } = useQuote()
  return (
    <div className="grid gap-6">
      <ScreenHeading>We can’t price this online</ScreenHeading>
      <Notice title="Why there’s no price">
        <ul className="grid gap-1">
          {reasons.map((reason) => (
            <li key={reason}>{reason}</li>
          ))}
        </ul>
      </Notice>
      <p className="text-lg">
        Your answers are saved. If something isn’t right, you can change it and
        try again.
      </p>
      <Actions>
        <Button
          size="lg"
          className="text-base"
          onClick={() => openView('review')}
        >
          Change your answers
        </Button>
      </Actions>
    </div>
  )
}

function ReadyQuote({
  answers,
  monthlyPrice,
}: {
  answers: Answers
  monthlyPrice: number
}) {
  const { openView } = useQuote()
  const employees = Number(answers.employees)

  return (
    <div className="grid gap-8">
      <ScreenHeading>Your quote for {answers.businessName}</ScreenHeading>
      <section
        aria-label="Price"
        className="grid gap-2 rounded-xl border bg-lime p-6 shadow-hard sm:p-8"
      >
        <p>
          <span className="font-serif text-6xl font-semibold md:text-7xl">
            {formatPounds(monthlyPrice)}
          </span>{' '}
          <span className="text-xl">a month</span>
        </p>
        <p>
          Based on {employees} employees. Cover runs from{' '}
          {formatDate(answers.startDate)} to{' '}
          {formatDate(policyEndDate(answers.startDate))}.
        </p>
      </section>
      <section aria-labelledby="included" className="grid gap-4">
        <h2 id="included" className="font-serif text-3xl font-semibold">
          What you’re covered for
        </h2>
        <dl className="rounded-xl border bg-white px-6">
          <CoverRow
            protects="Your customers"
            term="Public liability"
            limit={`Up to ${formatPounds(LIABILITY_LIMIT)}`}
          >
            Helps if someone says your business hurt them or damaged their
            property.
          </CoverRow>
          <CoverRow
            protects="Your equipment"
            term="Business equipment"
            limit={`Up to ${formatPounds(EQUIPMENT_LIMIT)}`}
          >
            Helps repair or replace your equipment. You pay the first{' '}
            {formatPounds(EQUIPMENT_EXCESS)} of each equipment claim. This is
            called the excess.
          </CoverRow>
        </dl>
        <StockExclusion />
      </section>
      <Actions>
        <Button
          size="lg"
          variant="outline"
          className="text-base"
          onClick={() => openView('review')}
        >
          Change your answers
        </Button>
      </Actions>
    </div>
  )
}

function CoverRow({
  protects,
  term,
  limit,
  children,
}: {
  protects: string
  term: string
  limit: string
  children: ReactNode
}) {
  return (
    <div className="grid gap-x-6 gap-y-2 border-b py-5 last:border-b-0 sm:grid-cols-[14rem_1fr]">
      <dt>
        <span className="block font-semibold">{protects}</span>
        <span className="text-muted-foreground">{term}</span>
      </dt>
      <dd className="grid gap-1">
        <span className="text-xl font-semibold">{limit}</span>
        <span>{children}</span>
      </dd>
    </div>
  )
}

function Actions({ children }: { children: ReactNode }) {
  return <div className="flex flex-col gap-3 sm:flex-row">{children}</div>
}

import type { ReactNode } from 'react'

import { formatDate, formatPounds, parsePounds } from '@/lib/format'

import { EditableSection } from '../components/EditableSection'
import { NotIncluded } from '../components/NotIncluded'
import { PricePanel, RequestButton } from '../components/PricePanel'
import { ScreenHeading } from '../components/ScreenHeading'
import type { Answers } from '../model/answers'
import { EQUIPMENT_EXCESS, LIABILITY_LIMIT } from '../model/quote'
import { summarise } from '../model/summary'
import { useQuote } from '../state/quote-context'

export function QuoteScreen() {
  const { state, changeAnswers, requestQuote } = useQuote()
  const { answers, quote, previousPrice } = state

  return (
    <div className="grid gap-10">
      <ScreenHeading>Your quote for {answers.businessName}</ScreenHeading>
      <PricePanel
        quote={quote}
        answers={answers}
        previousPrice={previousPrice}
        onRequest={requestQuote}
      />
      <EditableSection
        step="cover"
        title="What you’re covered for"
        heading="h2"
        answers={answers}
        onSave={changeAnswers}
      >
        <CoverSummary answers={answers} />
      </EditableSection>
      <NotIncluded />
      <section aria-labelledby="answers-title" className="grid gap-4">
        <h2 id="answers-title" className="font-serif text-3xl font-semibold">
          Your answers
        </h2>
        <div className="rounded-xl border bg-white px-6">
          {summarise(answers).map(({ step, title, rows }) => (
            <EditableSection
              key={step}
              step={step}
              title={title}
              answers={answers}
              onSave={changeAnswers}
              className="border-b py-6 last:border-b-0"
            >
              <dl className="grid gap-3">
                {rows.map(({ label, value }) => (
                  <div
                    key={label}
                    className="grid gap-x-6 sm:grid-cols-[14rem_1fr]"
                  >
                    <dt className="text-muted-foreground">{label}</dt>
                    <dd className="font-medium break-words">{value}</dd>
                  </div>
                ))}
              </dl>
            </EditableSection>
          ))}
        </div>
      </section>
      {quote.status === 'idle' && <RequestButton onRequest={requestQuote} />}
    </div>
  )
}

function CoverSummary({ answers }: { answers: Answers }) {
  return (
    <dl className="rounded-xl border bg-white px-6">
      {answers.liability && (
        <CoverRow
          protects="Your customers"
          term="Public liability"
          value={`Up to ${formatPounds(LIABILITY_LIMIT)}`}
        >
          Helps if someone says your business hurt them or damaged their
          property.
        </CoverRow>
      )}
      {answers.equipment && (
        <CoverRow
          protects="Your equipment"
          term="Business equipment"
          value={`Up to ${formatPounds(parsePounds(answers.equipmentAmount))}`}
        >
          Helps repair or replace your equipment. You pay the first{' '}
          {formatPounds(EQUIPMENT_EXCESS)} of each equipment claim. This is
          called the excess.
        </CoverRow>
      )}
      <CoverRow
        protects="Your start date"
        term="When cover begins"
        value={formatDate(answers.startDate)}
      />
    </dl>
  )
}

function CoverRow({
  protects,
  term,
  value,
  children,
}: {
  protects: string
  term: string
  value: string
  children?: ReactNode
}) {
  return (
    <div className="grid gap-x-6 gap-y-2 border-b py-5 last:border-b-0 sm:grid-cols-[14rem_1fr]">
      <dt>
        <span className="block font-semibold">{protects}</span>
        <span className="text-muted-foreground">{term}</span>
      </dt>
      <dd className="grid gap-1">
        <span className="text-xl font-semibold">{value}</span>
        {children && <span>{children}</span>}
      </dd>
    </div>
  )
}

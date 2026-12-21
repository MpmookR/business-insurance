import { ChevronDownIcon } from 'lucide-react'
import { type ReactNode, useId, useState } from 'react'

import { cn } from '@/lib/utils'

import type { Answers } from '../model/answers'
import { paymentSummary, type SummaryRow } from '../model/payment-summary'
import { Collapse } from './Collapse'

interface PaymentSummaryProps {
  answers: Answers
  monthlyPrice: number
}

/** What's being bought, beside the button that buys it. Open to start with. */
export function PaymentSummary({ answers, monthlyPrice }: PaymentSummaryProps) {
  const summary = paymentSummary(answers, monthlyPrice)
  const [isOpen, setIsOpen] = useState(true)
  const contentId = useId()

  return (
    <section className="rounded-xl border bg-white px-6 sm:px-8">
      <h2>
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={contentId}
          onClick={() => setIsOpen(!isOpen)}
          className="flex w-full cursor-pointer items-start justify-between gap-4 rounded-lg py-6 text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <span className="grid gap-1">
            <span className="font-serif text-2xl font-semibold">
              {summary.title}
            </span>
            <span className="text-muted-foreground">{summary.subtitle}</span>
            {/* Under the name on a phone, so the name has room for one line. */}
            <span className="text-lg font-semibold sm:hidden">
              {summary.monthly}
            </span>
          </span>
          <span className="flex shrink-0 items-center gap-3 pt-1">
            <span className="hidden text-lg font-semibold sm:inline">
              {summary.monthly}
            </span>
            <ChevronDownIcon
              aria-hidden
              className={cn(
                'size-5 transition-transform motion-reduce:transition-none',
                isOpen && 'rotate-180',
              )}
            />
          </span>
        </button>
      </h2>
      <div id={contentId}>
        <Collapse isOpen={isOpen}>
          <div className="grid border-t">
            <dl className="grid gap-3 py-5">
              <Rows rows={summary.details} />
            </dl>
            <Group title="Covers">
              <Rows rows={summary.covers} />
            </Group>
            <Group title="Payments">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6">
                <dt className="text-lg font-semibold">Due today</dt>
                <dd className="font-serif text-5xl font-semibold text-green-dark">
                  {summary.dueToday}
                </dd>
              </div>
              <Rows rows={summary.payments} />
            </Group>
            <dl className="flex items-baseline justify-between gap-6 border-t py-5 font-semibold">
              <dt className="text-lg">Total for the year</dt>
              <dd className="text-2xl">{summary.total}</dd>
            </dl>
          </div>
        </Collapse>
      </div>
    </section>
  )
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="grid gap-3 border-t py-5">
      <h3 className="text-sm font-semibold tracking-wide text-muted-foreground uppercase">
        {title}
      </h3>
      <dl className="grid gap-3">{children}</dl>
    </div>
  )
}

function Rows({ rows }: { rows: SummaryRow[] }) {
  return rows.map(({ label, value }) => (
    <div key={label} className="flex flex-wrap justify-between gap-x-6">
      <dt>{label}</dt>
      <dd className="font-medium">{value}</dd>
    </div>
  ))
}

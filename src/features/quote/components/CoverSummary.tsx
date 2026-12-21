import type { ReactNode } from 'react'

import { formatDate, formatPounds, parsePounds } from '@/lib/format'

import type { Answers } from '../model/answers'
import { EQUIPMENT_EXCESS, LIABILITY_LIMIT } from '../model/quote'

/** What is covered, up to how much, and the excess, in everyday words. */
export function CoverSummary({ answers }: { answers: Answers }) {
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
          Helps repair or replace your equipment.
        </CoverRow>
      )}
      {answers.equipment && (
        <CoverRow
          protects="What you pay first"
          term="Equipment excess"
          value={formatPounds(EQUIPMENT_EXCESS)}
        >
          The part you pay on each equipment claim.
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

interface CoverRowProps {
  protects: string
  term: string
  value: string
  children?: ReactNode
}

function CoverRow({ protects, term, value, children }: CoverRowProps) {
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

import type { ReactNode } from 'react'

import { formatPounds, parsePounds } from '@/lib/format'

import type { Answers } from '../model/answers'
import { EQUIPMENT_EXCESS, LIABILITY_LIMIT } from '../model/quote'

/** Each cover on the left, how much it pays on the right. */
export function CoverSummary({ answers }: { answers: Answers }) {
  return (
    <ul className="rounded-xl border bg-white px-6 sm:px-8">
      {answers.liability && (
        <CoverItem
          protects="Your customers"
          term="Public liability"
          limit={LIABILITY_LIMIT}
          explanation="Helps protect your business against claims for injury or damage to someone’s property."
        />
      )}
      {answers.equipment && (
        <CoverItem
          protects="Your equipment"
          term="Business equipment"
          limit={parsePounds(answers.equipmentAmount)}
          explanation="Helps repair or replace your equipment if it’s damaged in a way your policy covers."
        >
          <EquipmentExcess />
        </CoverItem>
      )}
    </ul>
  )
}

interface CoverItemProps {
  protects: string
  term: string
  limit: number
  explanation: string
  children?: ReactNode
}

function CoverItem({
  protects,
  term,
  limit,
  explanation,
  children,
}: CoverItemProps) {
  return (
    <li className="grid gap-4 border-b py-6 last:border-b-0">
      <div className="grid gap-x-6 gap-y-2 sm:flex sm:justify-between">
        <div>
          <h3 className="font-serif text-2xl font-semibold">{protects}</h3>
          <p className="text-muted-foreground">{term}</p>
        </div>
        <p className="sm:text-right">
          <span className="block text-muted-foreground">Cover up to</span>{' '}
          <strong className="text-2xl font-semibold text-green-dark">
            {formatPounds(limit)}
          </strong>
        </p>
      </div>
      <p>{explanation}</p>
      {children}
    </li>
  )
}

/** The same size as the limits, because it's money the customer pays. */
function EquipmentExcess() {
  return (
    <div className="grid gap-1 rounded-xl bg-green-light p-5">
      <p className="flex flex-wrap items-baseline justify-between gap-x-6 font-semibold">
        <span className="text-lg">Equipment excess</span>{' '}
        <strong className="text-2xl font-semibold">
          {formatPounds(EQUIPMENT_EXCESS)}
        </strong>
      </p>
      <p>The amount you pay towards each equipment claim.</p>
    </div>
  )
}

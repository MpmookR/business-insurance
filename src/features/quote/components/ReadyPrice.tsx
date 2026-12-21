import { formatDate, formatPounds, policyEndDate } from '@/lib/format'

import type { Answers } from '../model/answers'
import { countEmployees, type PreviousPrice } from '../model/quote'
import type { Detail } from './DetailList'
import { Highlight } from './Highlight'

interface ReadyPriceProps {
  monthlyPrice: number
  answers: Answers
  previousPrice: PreviousPrice | null
}

/** Reads from big to small: the price, how much it changed, then the facts. */
export function ReadyPrice({
  monthlyPrice,
  answers,
  previousPrice,
}: ReadyPriceProps) {
  const employees = countEmployees(Number(answers.employees))
  const change = previousPrice ? monthlyPrice - previousPrice.monthlyPrice : 0
  const hasChanged = previousPrice !== null && change !== 0

  const facts: Detail[] = [
    ...(hasChanged
      ? [
          {
            label: 'Why it changed',
            value: `${employees} instead of ${previousPrice.employees}`,
          },
          { label: 'Your cover limits', value: 'Same as before' },
        ]
      : [{ label: 'Based on', value: employees }]),
    {
      label: 'Your cover runs',
      value: `${formatDate(answers.startDate)} to ${formatDate(policyEndDate(answers.startDate))}`,
    },
  ]

  return (
    <>
      <p>
        <span className="font-serif text-6xl font-semibold md:text-7xl">
          {formatPounds(monthlyPrice)}
        </span>{' '}
        <span className="text-xl">a month</span>
      </p>
      {hasChanged && (
        <p className="flex flex-wrap items-baseline gap-x-4 gap-y-2 text-xl">
          <strong className="text-2xl font-semibold">
            <Highlight>
              {formatPounds(Math.abs(change))} {change > 0 ? 'more' : 'less'} a
              month
            </Highlight>
          </strong>{' '}
          <span>
            Was <s>{formatPounds(previousPrice.monthlyPrice)}</s>
          </span>
        </p>
      )}
      <dl className="my-2 flex flex-wrap gap-x-10 gap-y-4 border-t pt-4">
        {facts.map(({ label, value }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd className="text-lg font-semibold">{value}</dd>
          </div>
        ))}
      </dl>
    </>
  )
}

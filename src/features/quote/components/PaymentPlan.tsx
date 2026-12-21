import { formatPounds } from '@/lib/format'

import { paymentPlan } from '../model/purchase'

/** Reads in the order it matters: pay now, pay next, then the whole year. */
export function PaymentPlan({ monthlyPrice }: { monthlyPrice: number }) {
  const plan = paymentPlan(monthlyPrice)
  return (
    <dl className="rounded-xl border bg-white px-6 sm:px-8">
      <div className="grid gap-1 py-6">
        <dt className="text-lg font-semibold">Due today</dt>
        <dd className="flex flex-wrap items-baseline gap-x-3">
          <span className="font-serif text-6xl font-semibold text-green-dark md:text-7xl">
            {formatPounds(plan.dueToday)}
          </span>{' '}
          <span className="text-lg text-muted-foreground">
            First monthly payment
          </span>
        </dd>
      </div>
      <div className="flex items-baseline justify-between gap-6 border-t border-disabled-bg pt-5 text-lg">
        <dt>{plan.paymentsLeft} remaining monthly payments</dt>
        <dd className="shrink-0 font-semibold">
          {formatPounds(monthlyPrice)} each
        </dd>
      </div>
      <div className="flex items-baseline justify-between gap-6 pt-3 pb-5 text-muted-foreground">
        <dt>Additional fees</dt>
        <dd className="font-medium">{formatPounds(0)}</dd>
      </div>
      <div className="flex items-baseline justify-between gap-6 border-t border-disabled-bg py-5 font-semibold">
        <dt className="text-lg">Total annual cost</dt>
        <dd className="text-2xl">{formatPounds(plan.total)}</dd>
      </div>
    </dl>
  )
}

import { formatPounds } from '@/lib/format'

import { paymentPlan } from '../model/purchase'

export function PaymentPlan({ monthlyPrice }: { monthlyPrice: number }) {
  const plan = paymentPlan(monthlyPrice)
  const rows = [
    { label: 'Pay today', value: formatPounds(plan.dueToday) },
    {
      label: `Then ${plan.paymentsLeft} monthly payments`,
      value: `${formatPounds(monthlyPrice)} each`,
    },
    { label: 'Extra fees', value: 'None' },
    { label: 'Total for the year', value: formatPounds(plan.total) },
  ]
  return (
    <dl className="rounded-xl border bg-white px-6">
      {rows.map(({ label, value }) => (
        <div
          key={label}
          className="flex justify-between gap-6 border-b py-4 last:border-b-0 last:text-xl last:font-semibold"
        >
          <dt>{label}</dt>
          <dd className="text-right font-semibold">{value}</dd>
        </div>
      ))}
    </dl>
  )
}

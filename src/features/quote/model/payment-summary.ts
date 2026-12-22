import {
  formatDate,
  formatPounds,
  parsePounds,
  policyEndDate,
} from '@/lib/format'

import type { Answers } from './answers'
import { EQUIPMENT_EXCESS, LIABILITY_LIMIT } from './quote'
import { PAYMENTS_A_YEAR, paymentPlan } from './purchase'

export interface SummaryRow {
  label: string
  value: string
}

/** Everything being bought, written from the customer's own answers. */
export function paymentSummary(answers: Answers, monthlyPrice: number) {
  const plan = paymentPlan(monthlyPrice)
  const coverCount = Number(answers.liability) + Number(answers.equipment)

  const covers: SummaryRow[] = []
  if (answers.liability) {
    covers.push({
      label: 'Public liability',
      value: `Up to ${formatPounds(LIABILITY_LIMIT)}`,
    })
  }
  if (answers.equipment) {
    covers.push(
      {
        label: 'Business equipment',
        value: `Up to ${formatPounds(parsePounds(answers.equipmentAmount))}`,
      },
      { label: 'Equipment excess', value: formatPounds(EQUIPMENT_EXCESS) },
    )
  }

  // Listed with the covers, so it reads as part of the policy, not a warning.
  covers.push({ label: 'Exclusion', value: 'Stock spoilage' })

  return {
    title: `${answers.businessName}’s cover`,
    subtitle: `${coverCount === 1 ? '1 cover' : `${coverCount} covers`} · ${PAYMENTS_A_YEAR} months`,
    monthly: `${formatPounds(monthlyPrice)} a month`,
    details: [
      { label: 'Cover starts', value: formatDate(answers.startDate) },
      {
        label: 'Cover ends',
        value: formatDate(policyEndDate(answers.startDate)),
      },
      { label: 'Employees', value: String(Number(answers.employees)) },
    ],
    covers,
    dueToday: formatPounds(plan.dueToday),
    payments: [
      {
        label: `${plan.paymentsLeft} more monthly payments`,
        value: `${formatPounds(monthlyPrice)} each`,
      },
      { label: 'Additional fees', value: formatPounds(0) },
    ],
    total: formatPounds(plan.total),
  }
}

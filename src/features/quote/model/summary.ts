import { formatDate, formatPounds, parsePounds } from '@/lib/format'

import { activityLabel } from './activities'
import { type Answers, fullName } from './answers'
import { claimsOptions, optionLabel, premisesOptions } from './options'

const premisesLabel = ({ premises, shopTenure }: Answers) => {
  if (premises !== 'shop' || !shopTenure) {
    return optionLabel(premisesOptions, premises)
  }
  return shopTenure === 'lease' ? 'A shop you lease' : 'A shop you own'
}
import type { QuestionStep } from './steps'

export interface SummarySection {
  step: QuestionStep
  title: string
  rows: { label: string; value: string }[]
}

/** Everything except the cover, which the quote page explains in full. */
export function summarise(answers: Answers): SummarySection[] {
  return [
    {
      step: 'activity',
      title: 'Type of business',
      rows: [{ label: 'What you do', value: activityLabel(answers.activity) }],
    },
    {
      step: 'business',
      title: 'Business details',
      rows: [
        { label: 'Business name', value: answers.businessName },
        {
          label: 'Address',
          value: `${answers.addressLine}, ${answers.town}, ${answers.postcode.toUpperCase()}`,
        },
        {
          label: 'Premises',
          value: premisesLabel(answers),
        },
        {
          label: 'Trading since',
          value: answers.notTradingYet
            ? 'Not trading yet'
            : answers.tradingSince,
        },
      ],
    },
    {
      step: 'contact',
      title: 'Contact',
      rows: [
        { label: 'Name', value: fullName(answers) },
        { label: 'Email', value: answers.email },
      ],
    },
    {
      step: 'details',
      title: 'A few more details',
      rows: [
        { label: 'Employees', value: String(Number(answers.employees)) },
        {
          label: 'Yearly turnover',
          value: formatPounds(parsePounds(answers.turnover)),
        },
        {
          label: 'Previous claims',
          value:
            answers.claims === 'none'
              ? 'None'
              : optionLabel(claimsOptions, answers.claims),
        },
        { label: 'Cover starts', value: formatDate(answers.startDate) },
      ],
    },
  ]
}

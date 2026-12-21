import { formatDate, formatPounds, parsePounds } from '@/lib/format'

import { activityLabel } from './activities'
import type { Answers } from './answers'
import { claimsOptions, optionLabel, premisesOptions } from './options'
import type { QuestionStep } from './steps'

export interface SummarySection {
  step: QuestionStep
  title: string
  rows: { label: string; value: string }[]
}

export function summarise(answers: Answers): SummarySection[] {
  const covers = [
    answers.liability && 'Public liability',
    answers.equipment && 'Business equipment',
  ].filter(Boolean)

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
          value: optionLabel(premisesOptions, answers.premises),
        },
        { label: 'Trading since', value: answers.tradingSince },
      ],
    },
    {
      step: 'contact',
      title: 'Contact',
      rows: [
        { label: 'Name', value: answers.contactName },
        { label: 'Email', value: answers.email },
      ],
    },
    {
      step: 'cover',
      title: 'Your cover',
      rows: [
        { label: 'Cover', value: covers.join(' and ') },
        ...(answers.equipment
          ? [
              {
                label: 'Equipment cover amount',
                value: formatPounds(parsePounds(answers.equipmentAmount)),
              },
            ]
          : []),
        { label: 'Cover starts', value: formatDate(answers.startDate) },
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
      ],
    },
  ]
}

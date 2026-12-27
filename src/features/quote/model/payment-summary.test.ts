import { expect, test } from 'vitest'

import { sampleAnswers } from '@/test/sample-business'

import { paymentSummary } from './payment-summary'

test('sums up Rise & Crumb’s cover from its answers', () => {
  const summary = paymentSummary(sampleAnswers, 65)
  expect(summary.title).toBe('Rise & Crumb’s cover')
  expect(summary.subtitle).toBe('2 covers · 12 months')
  expect(summary.monthly).toBe('£65 a month')
  expect(summary.details).toEqual([
    { label: 'Cover starts', value: '7 December 2026' },
    { label: 'Cover ends', value: '6 December 2027' },
    { label: 'Employees', value: '2' },
  ])
  expect(summary.covers).toEqual([
    { label: 'Public liability', value: 'Up to £1,000,000' },
    { label: 'Business equipment', value: 'Up to £15,000' },
    { label: 'Equipment excess', value: '£250' },
    { label: 'Exclusion', value: 'Stock spoilage' },
  ])
  expect(summary.dueToday).toBe('£65')
  expect(summary.payments).toEqual([
    { label: '11 more monthly payments', value: '£65 each' },
    { label: 'Additional fees', value: '£0' },
  ])
  expect(summary.total).toBe('£780')
})

test('follows the answers when they change', () => {
  const summary = paymentSummary(
    { ...sampleAnswers, employees: '4', startDate: '2027-01-01' },
    82,
  )
  expect(summary.details[1]).toEqual({
    label: 'Cover ends',
    value: '31 December 2027',
  })
  expect(summary.details[2].value).toBe('4')
  expect(summary.total).toBe('£984')
})

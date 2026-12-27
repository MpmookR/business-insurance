import { expect, test } from 'vitest'

import { policyEndDate } from '@/lib/format'
import { sampleAnswers } from '@/test/sample-business'

import { answersKey, rate } from './quote'

test.each([
  ['2', 65],
  ['4', 82],
])('prices %s employees at £%i', (employees, monthlyPrice) => {
  expect(rate({ ...sampleAnswers, employees })).toEqual({
    status: 'ready',
    monthlyPrice,
  })
})

test.each([
  { employees: '3' },
  { employees: '0' },
  { equipment: false },
  { equipmentAmount: '25,000' },
  { claims: 'some' as const },
  { premises: 'other' as const },
  { shopTenure: 'own' as const },
  { premises: 'home' as const },
  { premises: 'sharedKitchen' as const },
  { premises: 'mobile' as const },
  { premises: 'multiple' as const },
  { notTradingYet: true },
  { activity: 'florist' },
])('gives a reason instead of a price for %o', (change) => {
  const rating = rate({ ...sampleAnswers, ...change })
  expect(rating).toEqual({
    status: 'unavailable',
    reasons: [expect.any(String)],
  })
})

test('only answers that can change the price need a new quote', () => {
  const key = answersKey(sampleAnswers)
  expect(answersKey({ ...sampleAnswers, email: 'new@example.com' })).toBe(key)
  expect(answersKey({ ...sampleAnswers, employees: '4' })).not.toBe(key)
})

test('a policy ends the day before its anniversary', () => {
  expect(policyEndDate('2026-12-07')).toBe('2027-12-06')
})

import { expect, test } from 'vitest'

import { policyEndDate } from '@/lib/format'
import { willowBakery } from '@/test/willow-bakery'

import { rate } from './quote'

test.each([
  ['2', 65],
  ['4', 82],
])('prices %s employees at £%i', (employees, monthlyPrice) => {
  expect(rate({ ...willowBakery, employees })).toEqual({
    status: 'ready',
    monthlyPrice,
  })
})

test.each([
  { employees: '3' },
  { employees: '0' },
  { equipment: false },
  { equipmentAmount: '20,000' },
  { claims: 'some' as const },
  { activity: 'florist' },
])('gives a reason instead of a price for %o', (change) => {
  const rating = rate({ ...willowBakery, ...change })
  expect(rating).toEqual({
    status: 'unavailable',
    reasons: [expect.any(String)],
  })
})

test('a policy ends the day before its anniversary', () => {
  expect(policyEndDate('2026-12-07')).toBe('2027-12-06')
})

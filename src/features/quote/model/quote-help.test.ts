import { expect, test } from 'vitest'

import { sampleAnswers } from '@/test/sample-business'

import { quoteHelp } from './quote-help'

test('answers with an online price need no help', () => {
  expect(quoteHelp(sampleAnswers)).toBeNull()
})

test('cover is a choice, so people are invited to change it', () => {
  expect(quoteHelp({ ...sampleAnswers, equipment: false })).toMatchObject({
    step: 'cover',
    action: 'Review your cover',
    advice: expect.stringContaining('review or update your cover'),
  })
})

test.each([
  [{ activity: 'florist' }, 'activity'],
  [{ notTradingYet: true }, 'business'],
  [{ employees: '3' }, 'details'],
  [{ claims: 'some' as const }, 'details'],
  [{ claims: 'some' as const, equipment: false }, 'cover'],
])('facts are only checked, never encouraged to change: %o', (change, step) => {
  expect(quoteHelp({ ...sampleAnswers, ...change })).toMatchObject({
    step,
    advice: expect.stringContaining('If anything isn’t right'),
  })
})

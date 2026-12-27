import { expect, test } from 'vitest'

import { sampleAnswers } from '@/test/sample-business'

import { quoteFailure } from './quote-failure'

const previousPrice = { monthlyPrice: 65, employees: 2 }

test('a failed first quote says sorry, with no old price to explain', () => {
  expect(quoteFailure('error', sampleAnswers, null)).toEqual({
    title: 'Sorry, we couldn’t get your quote',
    cause: 'Something went wrong on our side',
    reassurance:
      'Your details are saved. You don’t need to enter anything again.',
    nextStep: null,
  })
})

test('a failed update names the corrected employee count', () => {
  const answers = { ...sampleAnswers, employees: '4' }
  expect(quoteFailure('error', answers, previousPrice)).toMatchObject({
    title: 'Sorry, we couldn’t update your quote',
    nextStep: 'We need a new price for 4 employees before you can continue.',
  })
})

test('a failed update for any other change speaks of the details', () => {
  const answers = { ...sampleAnswers, startDate: '2026-12-14' }
  expect(quoteFailure('error', answers, previousPrice).nextStep).toBe(
    'We need a new price for your updated details before you can continue.',
  )
})

test('closing the page is nobody’s fault, so there is no apology', () => {
  expect(quoteFailure('interrupted', sampleAnswers, null)).toMatchObject({
    title: 'Your quote isn’t finished yet',
    cause: 'The page closed before we finished',
  })
})

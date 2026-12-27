import { afterEach, expect, test } from 'vitest'

import { sampleAnswers } from '@/test/sample-business'

import { answersKey } from '../model/quote'
import type { Draft } from '../model/steps'
import { LocalDraftStorage } from './draft-storage'
import { CardDeclinedError, SimulatedPurchaseService } from './purchase-service'
import { SimulatedQuoteService } from './quote-service'

afterEach(() => localStorage.clear())

const storage = new LocalDraftStorage()
const draft: Draft = {
  answers: sampleAnswers,
  completed: ['activity', 'business'],
  visited: ['activity'],
  quote: { status: 'idle' },
  previousPrice: null,
  acceptance: null,
  payment: { status: 'idle' },
  policy: null,
}

test('restores a saved draft', () => {
  storage.save(draft)
  expect(storage.load()).toEqual(draft)
})

test('ignores damaged and outdated drafts', () => {
  localStorage.setItem('cover-draft', '{oops')
  expect(storage.load()).toBeNull()
  localStorage.setItem('cover-draft', JSON.stringify({ ...draft, version: 0 }))
  expect(storage.load()).toBeNull()
})

test('a quote saved for different answers is out of date', () => {
  storage.save({
    ...draft,
    quote: { status: 'ready', answersKey: 'old', monthlyPrice: 65 },
  })
  expect(storage.load()?.quote).toEqual({ status: 'outdated' })
})

test('a quote interrupted by closing the page can be retried', () => {
  const key = answersKey(sampleAnswers)
  storage.save({ ...draft, quote: { status: 'generating', answersKey: key } })
  expect(storage.load()?.quote).toEqual({
    status: 'failed',
    answersKey: key,
    reason: 'interrupted',
  })
})

test('a payment interrupted by closing the page can be retried', () => {
  storage.save({ ...draft, payment: { status: 'processing' } })
  expect(storage.load()?.payment).toEqual({
    status: 'failed',
    reason: 'interrupted',
  })
})

test('one purchase pays once, and only a declined card can be retried', async () => {
  const service = new SimulatedPurchaseService(0)
  const request = { purchaseId: 'a', amount: 82, cardNumber: '' }
  const declined = { ...request, cardNumber: '4000 0000 0000 0002' }
  const accepted = { ...request, cardNumber: '4242 4242 4242 4242' }

  await expect(service.purchase(declined)).rejects.toThrow(CardDeclinedError)
  const paid = service.purchase(accepted)
  expect(service.purchase(accepted)).toBe(paid)
  await expect(paid).resolves.toMatchObject({
    reference: 'DEMO-RC-001',
    amountPaid: 82,
    cardEnding: '4242',
  })
  expect(service.purchase(accepted)).toBe(paid)
})

test('a failed quote can be asked for again', async () => {
  const service = new SimulatedQuoteService(0)
  await expect(
    service.requestQuote(sampleAnswers, { simulateFailure: true }),
  ).rejects.toThrow()
  await expect(service.requestQuote(sampleAnswers)).resolves.toEqual({
    status: 'ready',
    monthlyPrice: 65,
  })
})

test('requests share a running quote, and later ones are worked out again', async () => {
  const service = new SimulatedQuoteService(0)
  const quote = service.requestQuote(sampleAnswers)
  expect(service.requestQuote(sampleAnswers)).toBe(quote)
  await expect(quote).resolves.toEqual({ status: 'ready', monthlyPrice: 65 })

  const again = service.requestQuote(sampleAnswers)
  expect(again).not.toBe(quote)
  await expect(again).resolves.toEqual({ status: 'ready', monthlyPrice: 65 })
})

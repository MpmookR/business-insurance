import { afterEach, expect, test } from 'vitest'

import { willowBakery } from '@/test/willow-bakery'

import type { Draft } from '../model/steps'
import { LocalDraftStorage } from './draft-storage'
import { SimulatedQuoteService } from './quote-service'

afterEach(() => localStorage.clear())

const storage = new LocalDraftStorage()
const draft: Draft = {
  answers: willowBakery,
  completed: ['activity', 'business'],
  quote: { status: 'idle' },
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

test('a quote interrupted by closing the page can be retried', () => {
  storage.save({ ...draft, quote: { status: 'generating', answersKey: 'k' } })
  expect(storage.load()?.quote).toEqual({
    status: 'failed',
    answersKey: 'k',
    reason: 'interrupted',
  })
})

test('repeated requests share one quote, and a failure can be retried', async () => {
  const service = new SimulatedQuoteService(0)
  const failed = service.requestQuote(willowBakery, { simulateFailure: true })
  expect(service.requestQuote(willowBakery)).toBe(failed)
  await expect(failed).rejects.toThrow()

  await expect(service.requestQuote(willowBakery)).resolves.toEqual({
    status: 'ready',
    monthlyPrice: 65,
  })
})

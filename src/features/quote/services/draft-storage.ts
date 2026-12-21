import { z } from 'zod'

import { type Answers, answersSchema } from '../model/answers'
import {
  answersKey,
  previousPriceSchema,
  type Quote,
  quoteSchema,
} from '../model/quote'
import { type Draft, questionSteps, views } from '../model/steps'

export interface DraftStorage {
  load(): Draft | null
  save(draft: Draft): void
  clear(): void
}

const STORAGE_KEY = 'cover-draft'
const VERSION = 1

const savedDraftSchema = z.object({
  version: z.literal(VERSION),
  updatedAt: z.string(),
  answers: answersSchema,
  completed: z.array(z.enum(questionSteps)),
  visited: z.array(z.enum(views)).default([]),
  quote: quoteSchema,
  previousPrice: previousPriceSchema.nullable().default(null),
})

/** Recovers a quote that was interrupted, or that no longer fits its answers. */
function restoreQuote(quote: Quote, answers: Answers): Quote {
  if (!('answersKey' in quote)) return quote
  if (quote.answersKey !== answersKey(answers)) return { status: 'outdated' }
  return quote.status === 'generating'
    ? { ...quote, status: 'failed', reason: 'interrupted' }
    : quote
}

/** Missing, damaged or outdated drafts load as null, so the app starts fresh. */
export class LocalDraftStorage implements DraftStorage {
  load(): Draft | null {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (!saved) return null
      const { answers, completed, visited, quote, previousPrice } =
        savedDraftSchema.parse(JSON.parse(saved))
      return {
        answers,
        completed,
        visited,
        quote: restoreQuote(quote, answers),
        previousPrice,
      }
    } catch {
      return null
    }
  }

  save(draft: Draft) {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          version: VERSION,
          updatedAt: new Date().toISOString(),
          ...draft,
        }),
      )
    } catch {
      // Storage can be full or blocked. The journey still works without it.
    }
  }

  clear() {
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch {
      // Nothing was saved, so there is nothing to clear.
    }
  }
}

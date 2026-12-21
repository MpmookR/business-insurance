import { z } from 'zod'

import { type Answers, answersSchema } from '../model/answers'
import {
  acceptanceSchema,
  type Payment,
  paymentSchema,
  policySchema,
} from '../model/purchase'
import {
  answersKey,
  previousPriceSchema,
  type Quote,
  quoteSchema,
} from '../model/quote'
import { type Draft, questionSteps, views } from '../model/steps'

export interface DraftStorage {
  load(): Draft | null
  /** Returns false when the browser won't store it. */
  save(draft: Draft): boolean
  clear(): void
}

const STORAGE_KEY = 'cover-draft'
// 2: the contact's name is split into first and last name.
const VERSION = 2

const versionSchema = z.object({ version: z.literal(VERSION) })

const draftSchema = z.object({
  answers: answersSchema,
  completed: z.array(z.enum(questionSteps)),
  visited: z.array(z.enum(views)).default([]),
  quote: quoteSchema,
  previousPrice: previousPriceSchema.nullable().default(null),
  acceptance: acceptanceSchema.nullable().default(null),
  payment: paymentSchema.default({ status: 'idle' }),
  policy: policySchema.nullable().default(null),
})

/** Recovers a quote that was interrupted, or that no longer fits its answers. */
function restoreQuote(quote: Quote, answers: Answers): Quote {
  if (!('answersKey' in quote)) return quote
  if (quote.answersKey !== answersKey(answers)) return { status: 'outdated' }
  return quote.status === 'generating'
    ? { ...quote, status: 'failed', reason: 'interrupted' }
    : quote
}

/** Closing the page stops a simulated payment, so it can safely be retried. */
const restorePayment = (payment: Payment): Payment =>
  payment.status === 'processing'
    ? { status: 'failed', reason: 'interrupted' }
    : payment

/** Missing, damaged or outdated drafts load as null, so the app starts fresh. */
export class LocalDraftStorage implements DraftStorage {
  load(): Draft | null {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (!saved) return null
      const contents: unknown = JSON.parse(saved)
      versionSchema.parse(contents)
      const draft = draftSchema.parse(contents)
      return {
        ...draft,
        quote: restoreQuote(draft.quote, draft.answers),
        payment: restorePayment(draft.payment),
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
      return true
    } catch {
      // Storage can be full or blocked. The journey still works without it.
      return false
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

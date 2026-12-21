import { z } from 'zod'

import { parsePounds } from '@/lib/format'

import { BAKERY_ID } from './activities'
import type { Answers } from './answers'

export const LIABILITY_LIMIT = 1_000_000
export const EQUIPMENT_LIMIT = 15_000
export const EQUIPMENT_EXCESS = 250

/** The only two prices the assignment supplies. Never add or estimate others. */
const monthlyPrices = new Map([
  [2, 65],
  [4, 82],
])

/** `answersKey` ties a quote to the exact answers it was made from. */
export const quoteSchema = z.discriminatedUnion('status', [
  z.object({ status: z.literal('idle') }),
  z.object({ status: z.literal('generating'), answersKey: z.string() }),
  z.object({
    status: z.literal('failed'),
    answersKey: z.string(),
    reason: z.enum(['error', 'interrupted']),
  }),
  z.object({
    status: z.literal('unavailable'),
    answersKey: z.string(),
    reasons: z.array(z.string()),
  }),
  z.object({
    status: z.literal('ready'),
    answersKey: z.string(),
    monthlyPrice: z.number(),
  }),
])

export type Quote = z.infer<typeof quoteSchema>

export type Rating =
  | { status: 'ready'; monthlyPrice: number }
  | { status: 'unavailable'; reasons: string[] }

export const answersKey = (answers: Answers) => JSON.stringify(answers)

/** Prices the supplied application only, and says what it can't price. */
export function rate(answers: Answers): Rating {
  const reasons: string[] = []
  const monthlyPrice = monthlyPrices.get(Number(answers.employees))

  if (answers.activity !== BAKERY_ID) {
    reasons.push('We only price retail bakeries online.')
  }
  if (!answers.liability || !answers.equipment) {
    reasons.push(
      'Our online price is for public liability and business equipment together.',
    )
  }
  if (
    answers.equipment &&
    parsePounds(answers.equipmentAmount) !== EQUIPMENT_LIMIT
  ) {
    reasons.push('Our online price is for £15,000 of equipment cover.')
  }
  if (monthlyPrice === undefined) {
    reasons.push(
      `We don’t have an online price for ${Number(answers.employees)} ${
        Number(answers.employees) === 1 ? 'employee' : 'employees'
      }.`,
    )
  }
  if (answers.claims !== 'none') {
    reasons.push('We can’t price businesses with previous claims online.')
  }

  return monthlyPrice !== undefined && reasons.length === 0
    ? { status: 'ready', monthlyPrice }
    : { status: 'unavailable', reasons }
}

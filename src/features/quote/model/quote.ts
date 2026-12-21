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
  // The answers behind the last quote changed, so a new one is needed.
  z.object({ status: z.literal('outdated') }),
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

/** The last price shown, kept to explain what changed. Never one to buy at. */
export const previousPriceSchema = z.object({
  monthlyPrice: z.number(),
  employees: z.number(),
})

export type PreviousPrice = z.infer<typeof previousPriceSchema>

export type Rating =
  | { status: 'ready'; monthlyPrice: number }
  | { status: 'unavailable'; reasons: string[] }

/** These can't change the price, so editing them keeps the quote. */
const notPriced: (keyof Answers)[] = ['businessName', 'contactName', 'email']

/** Identifies the answers a price depends on. */
export const answersKey = (answers: Answers) =>
  JSON.stringify(answers, (name, value: unknown) =>
    (notPriced as string[]).includes(name) ? undefined : value,
  )

export const countEmployees = (count: number) =>
  `${count} ${count === 1 ? 'employee' : 'employees'}`

/** Prices the supplied application only, and says what it can't price. */
export function rate(answers: Answers): Rating {
  const reasons: string[] = []
  const monthlyPrice = monthlyPrices.get(Number(answers.employees))

  if (answers.activity !== BAKERY_ID) {
    reasons.push('We only price retail bakeries online.')
  }
  if (answers.premises !== 'leased') {
    reasons.push(
      'Our online price is for one leased shop with equipment kept on site.',
    )
  }
  if (answers.notTradingYet) {
    reasons.push('We only price businesses that are already trading online.')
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
      `We don’t have an online price for ${countEmployees(Number(answers.employees))}.`,
    )
  }
  if (answers.claims !== 'none') {
    reasons.push('We can’t price businesses with previous claims online.')
  }

  return monthlyPrice !== undefined && reasons.length === 0
    ? { status: 'ready', monthlyPrice }
    : { status: 'unavailable', reasons }
}

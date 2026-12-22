import { z } from 'zod'

import { parsePounds } from '@/lib/format'

import { BAKERY_ID } from './activities'
import type { Answers } from './answers'
import type { QuestionStep } from './steps'

export const LIABILITY_LIMIT = 1_000_000
export const EQUIPMENT_LIMIT = 15_000
export const EQUIPMENT_EXCESS = 250

/** The only two prices the assignment supplies. Never add or estimate others. */
const monthlyPrices = new Map([
  [2, 65],
  [4, 82],
])

const pricedEmployees = [...monthlyPrices.keys()].join(' or ')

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
const notPriced: (keyof Answers)[] = [
  'businessName',
  'firstName',
  'lastName',
  'email',
]

/** Identifies the answers a price depends on. */
export const answersKey = (answers: Answers) =>
  JSON.stringify(answers, (name, value: unknown) =>
    (notPriced as string[]).includes(name) ? undefined : value,
  )

export const countEmployees = (count: number) =>
  `${count} ${count === 1 ? 'employee' : 'employees'}`

interface UnmetRule {
  /** The step with the answer behind it. */
  step: QuestionStep
  reason: string
}

/** Why the answers can't have an online price, in the order of the questions. */
export function unmetRules(answers: Answers): UnmetRule[] {
  const unmet: UnmetRule[] = []

  if (answers.activity !== BAKERY_ID) {
    unmet.push({
      step: 'activity',
      reason: 'Our online quotes are currently for retail bakeries.',
    })
  }
  if (answers.premises !== 'shop' || answers.shopTenure !== 'lease') {
    unmet.push({
      step: 'business',
      reason:
        'Our online quotes are currently for businesses with one leased shop and equipment kept on site.',
    })
  }
  if (answers.notTradingYet) {
    unmet.push({
      step: 'business',
      reason:
        'Our online quotes are currently for businesses that have started trading.',
    })
  }
  if (!answers.liability || !answers.equipment) {
    unmet.push({
      step: 'cover',
      reason:
        'Our online quotes currently require both public liability and business equipment cover.',
    })
  }
  if (
    answers.equipment &&
    parsePounds(answers.equipmentAmount) !== EQUIPMENT_LIMIT
  ) {
    unmet.push({
      step: 'cover',
      reason:
        'We don’t currently have an online quote for this level of equipment cover. For this demo, please select £15,000.',
    })
  }
  if (!monthlyPrices.has(Number(answers.employees))) {
    unmet.push({
      step: 'details',
      reason: `We don’t currently have an online quote for ${countEmployees(Number(answers.employees))}. For this demo, you can use ${pricedEmployees} employees.`,
    })
  }
  if (answers.claims !== 'none') {
    unmet.push({
      step: 'details',
      reason:
        'Our online quotes are currently for businesses with no previous claims.',
    })
  }
  return unmet
}

/** Prices the supplied application only, and says what it can't price. */
export function rate(answers: Answers): Rating {
  const reasons = unmetRules(answers).map((rule) => rule.reason)
  const monthlyPrice = monthlyPrices.get(Number(answers.employees))

  return monthlyPrice !== undefined && reasons.length === 0
    ? { status: 'ready', monthlyPrice }
    : { status: 'unavailable', reasons }
}

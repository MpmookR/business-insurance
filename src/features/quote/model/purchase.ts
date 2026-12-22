import { z } from 'zod'

import { TODAY } from '@/lib/today'

export const PAYMENTS_A_YEAR = 12

/** Twelve equal payments. The first is due at checkout, with no extra fees. */
export const paymentPlan = (monthlyPrice: number) => ({
  dueToday: monthlyPrice,
  paymentsLeft: PAYMENTS_A_YEAR - 1,
  leftToPay: monthlyPrice * (PAYMENTS_A_YEAR - 1),
  total: monthlyPrice * PAYMENTS_A_YEAR,
})

/** `id` identifies one purchase, so paying twice can't create two policies. */
export const acceptanceSchema = z.object({
  id: z.string(),
  /** False once an answer changes. The customer then has to accept again. */
  isCurrent: z.boolean(),
})

export type Acceptance = z.infer<typeof acceptanceSchema>

/** Never holds card details, because this is saved in the browser. */
export const paymentSchema = z.discriminatedUnion('status', [
  z.object({ status: z.literal('idle') }),
  z.object({ status: z.literal('processing') }),
  z.object({
    status: z.literal('failed'),
    reason: z.enum(['declined', 'error', 'interrupted']),
  }),
])

export type Payment = z.infer<typeof paymentSchema>
export type PaymentFailure = Extract<Payment, { status: 'failed' }>['reason']

export const policySchema = z.object({
  reference: z.string(),
  paidOn: z.string(),
  amountPaid: z.number(),
  cardEnding: z.string(),
})

export type Policy = z.infer<typeof policySchema>

export interface TestCard {
  id: 'works' | 'declined'
  label: string
  number: string
  isDeclined: boolean
}

export const testCards: TestCard[] = [
  {
    id: 'works',
    label: 'Payment works',
    number: '4242 4242 4242 4242',
    isDeclined: false,
  },
  {
    id: 'declined',
    label: 'Card is declined',
    number: '4000 0000 0000 0002',
    isDeclined: true,
  },
]

const digitsOnly = (text: string) => text.replace(/\D/g, '')

export const findTestCard = (number: string) =>
  testCards.find((card) => digitsOnly(card.number) === digitsOnly(number))

const thisMonth = TODAY.slice(2, 4) + TODAY.slice(5, 7)

/** Only test cards pass, so a real card number can never be submitted. */
export const paymentDetailsSchema = z.object({
  cardName: z.string().trim().min(1, 'Enter the name on the card'),
  receiptEmail: z
    .string()
    .trim()
    .min(1, 'Enter an email address')
    .pipe(z.email('Enter an email address like name@example.com')),
  cardNumber: z
    .string()
    .trim()
    .min(1, 'Enter a test card number')
    .refine(
      (number) => number === '' || findTestCard(number) !== undefined,
      'Use a test card, such as 4242 4242 4242 4242. Please don’t enter a real card.',
    ),
  expiry: z
    .string()
    .trim()
    .regex(
      /^(0[1-9]|1[0-2])\/\d{2}$/,
      'Enter the expiry date as MM/YY, such as 12/30',
    )
    .refine(
      (expiry) =>
        !/^\d{2}\/\d{2}$/.test(expiry) ||
        expiry.slice(3) + expiry.slice(0, 2) >= thisMonth,
      'This date has passed. Enter a later one, such as 12/30',
    ),
  securityCode: z
    .string()
    .trim()
    .regex(/^\d{3}$/, 'Enter the 3 digits, such as 123'),
})

export type PaymentDetails = z.infer<typeof paymentDetailsSchema>

export const paymentMethods = ['card', 'works', 'declined'] as const
export type PaymentMethod = (typeof paymentMethods)[number]

const receiptSchema = paymentDetailsSchema.pick({ receiptEmail: true })

/**
 * The Pay form: a card needs all its details, while a test card is ready to
 * pay with, like a saved wallet. Every method needs a receipt email.
 */
export const paymentFormSchema = z
  .object({
    method: z.enum(paymentMethods),
    receiptEmail: z.string(),
    cardName: z.string(),
    cardNumber: z.string(),
    expiry: z.string(),
    securityCode: z.string(),
  })
  .superRefine((form, context) => {
    const schema = form.method === 'card' ? paymentDetailsSchema : receiptSchema
    for (const issue of schema.safeParse(form).error?.issues ?? []) {
      context.addIssue({
        code: 'custom',
        message: issue.message,
        path: issue.path,
      })
    }
  })

export type PaymentForm = z.infer<typeof paymentFormSchema>

/** The number to charge: the one typed in, or the chosen test card's. */
export const cardToCharge = (form: PaymentForm) =>
  form.method === 'card'
    ? form.cardNumber
    : testCards.find((card) => card.id === form.method)!.number

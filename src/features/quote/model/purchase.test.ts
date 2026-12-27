import { expect, test } from 'vitest'

import {
  cardToCharge,
  paymentDetailsSchema,
  paymentFormSchema,
  paymentPlan,
} from './purchase'

const details = {
  cardName: 'Robin Hale',
  receiptEmail: 'robin@riseandcrumb.example',
  cardNumber: '4242424242424242',
  expiry: '12/30',
  securityCode: '123',
}

test('splits £984 into twelve payments of £82', () => {
  expect(paymentPlan(82)).toEqual({
    dueToday: 82,
    paymentsLeft: 11,
    leftToPay: 902,
    total: 984,
  })
})

test('accepts a test card, with or without spaces', () => {
  expect(paymentDetailsSchema.safeParse(details).success).toBe(true)
  const spaced = { ...details, cardNumber: '4242 4242 4242 4242' }
  expect(paymentDetailsSchema.safeParse(spaced).success).toBe(true)
})

test.each([
  [{ cardName: ' ' }, 'Enter the name on the card'],
  [{ receiptEmail: 'robin' }, 'Enter an email address like name@example.com'],
  [{ cardNumber: '' }, 'Enter a test card number'],
  [
    { cardNumber: '5555 5555 5555 4444' },
    'Use a test card, such as 4242 4242 4242 4242. Please don’t enter a real card.',
  ],
  [{ expiry: '1330' }, 'Enter the expiry date as MM/YY, such as 12/30'],
  [
    { expiry: '11/26' },
    'This date has passed. Enter a later one, such as 12/30',
  ],
  [{ securityCode: '12' }, 'Enter the 3 digits, such as 123'],
])('explains what is wrong with %o', (change, message) => {
  const result = paymentDetailsSchema.safeParse({ ...details, ...change })
  expect(result.error?.issues.map((issue) => issue.message)).toEqual([message])
})

const blankCard = {
  receiptEmail: 'robin@riseandcrumb.example',
  cardName: '',
  cardNumber: '',
  expiry: '',
  securityCode: '',
}

test('a test card pays without card details', () => {
  const form = paymentFormSchema.parse({ ...blankCard, method: 'declined' })
  expect(cardToCharge(form)).toBe('4000 0000 0000 0002')
})

test('a card needs its details, and every method needs an email', () => {
  const card = paymentFormSchema.safeParse({ ...blankCard, method: 'card' })
  expect(card.error?.issues.map((issue) => issue.path[0])).toEqual([
    'cardName',
    'cardNumber',
    'expiry',
    'securityCode',
  ])
  const noEmail = { ...blankCard, method: 'works', receiptEmail: '' }
  expect(paymentFormSchema.safeParse(noEmail).error?.issues[0].path).toEqual([
    'receiptEmail',
  ])
  expect(
    cardToCharge(
      paymentFormSchema.parse({ ...blankCard, ...details, method: 'card' }),
    ),
  ).toBe('4242424242424242')
})

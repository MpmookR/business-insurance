import { expect, test } from 'vitest'

import { paymentDetailsSchema, paymentPlan } from './purchase'

const details = {
  cardName: 'Alex Morgan',
  receiptEmail: 'alex@willowbakery.example',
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
  [{ receiptEmail: 'alex' }, 'Enter an email address like name@example.com'],
  [{ cardNumber: '' }, 'Enter a test card number'],
  [
    { cardNumber: '5555 5555 5555 4444' },
    'Use one of the test cards above. Please don’t enter a real card.',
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

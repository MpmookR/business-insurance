import { expect, test } from 'vitest'

import {
  formatExpiry,
  groupCardNumber,
  groupThousands,
  parsePounds,
} from './format'

test.each([
  ['2000', '2,000'],
  ['20000', '20,000'],
  ['1500000', '1,500,000'],
  ['999', '999'],
  ['15,000', '15,000'],
  ['£ 1 2 3 4', '1,234'],
  ['', ''],
])('groups %s as %s', (typed, grouped) => {
  expect(groupThousands(typed).text).toBe(grouped)
})

test('keeps the cursor after the digit it was after', () => {
  // Typing a 5 in the middle of "15,000" gives "155,000" with the cursor after the 5.
  expect(groupThousands('155,000', 3)).toEqual({ text: '155,000', caret: 3 })
  // Typing a 0 after "1,000" moves the comma, and the cursor stays at the end.
  expect(groupThousands('1,0000', 6)).toEqual({ text: '10,000', caret: 6 })
  // Deleting the comma's neighbour keeps the cursor beside the same digit.
  expect(groupThousands('1,00', 2)).toEqual({ text: '100', caret: 1 })
})

test('grouped amounts still read as numbers', () => {
  expect(parsePounds(groupThousands('180000').text)).toBe(180000)
})

test.each([
  ['4242424242424242', '4242 4242 4242 4242'],
  ['424242', '4242 42'],
  ['4242', '4242'],
  ['4242 4242 4242 4242 99', '4242 4242 4242 4242'],
])('spaces the card number %s as %s', (typed, grouped) => {
  expect(groupCardNumber(typed).text).toBe(grouped)
})

test('keeps the cursor beside the same digit in a card number', () => {
  // Typing the fifth digit jumps the cursor over the new space.
  expect(groupCardNumber('42424', 5)).toEqual({ text: '4242 4', caret: 6 })
})

test.each([
  ['1230', '12/30'],
  ['123', '12/3'],
  ['12', '12'],
  ['12/30', '12/30'],
  ['12 / 305', '12/30'],
])('formats the expiry %s as %s', (typed, formatted) => {
  expect(formatExpiry(typed).text).toBe(formatted)
})

test('deleting back past the slash removes it', () => {
  expect(formatExpiry('12/', 3)).toEqual({ text: '12', caret: 2 })
})

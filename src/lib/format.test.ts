import { expect, test } from 'vitest'

import { groupThousands, parsePounds } from './format'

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

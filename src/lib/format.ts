const pounds = new Intl.NumberFormat('en-GB', {
  style: 'currency',
  currency: 'GBP',
  maximumFractionDigits: 0,
})

const longDate = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
})

export const formatPounds = (amount: number) => pounds.format(amount)

export const formatDate = (isoDate: string) =>
  longDate.format(new Date(`${isoDate}T00:00:00Z`))

/** Reads "£15,000" or "15000" as 15000. Returns NaN for anything else. */
export function parsePounds(text: string) {
  const digits = text.trim().replace(/^£/, '').replace(/,/g, '')
  return /^\d+$/.test(digits) ? Number(digits) : NaN
}

export interface Typed {
  text: string
  caret: number
}

/**
 * Lays out the digits someone types, keeping the cursor after the same digit.
 * Anything that isn't a digit is dropped, and digits past the limit too.
 */
function shapeDigits(
  text: string,
  caret: number,
  maxDigits: number,
  shape: (digits: string) => string,
): Typed {
  const digits = text.replace(/\D/g, '').slice(0, maxDigits)
  const digitsBeforeCaret = Math.min(
    text.slice(0, caret).replace(/\D/g, '').length,
    digits.length,
  )
  const shaped = shape(digits)

  let seen = 0
  let position = 0
  while (position < shaped.length && seen < digitsBeforeCaret) {
    if (/\d/.test(shaped[position])) seen += 1
    position += 1
  }
  return { text: shaped, caret: position }
}

/** Adds thousands commas as someone types an amount: 20000 becomes 20,000. */
export const groupThousands = (text: string, caret = text.length) =>
  shapeDigits(text, caret, Infinity, (digits) =>
    digits.replace(/\B(?=(\d{3})+(?!\d))/g, ','),
  )

/** Spaces a card number in fours as it's typed: 4242 4242 4242 4242. */
export const groupCardNumber = (text: string, caret = text.length) =>
  shapeDigits(text, caret, 16, (digits) =>
    digits.replace(/(\d{4})(?=\d)/g, '$1 '),
  )

/** Adds the slash to an expiry date as it's typed: 1230 becomes 12/30. */
export const formatExpiry = (text: string, caret = text.length) =>
  shapeDigits(text, caret, 4, (digits) =>
    digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits,
  )

/** A policy lasts a year, so it ends the day before its anniversary. */
export function policyEndDate(startDate: string) {
  const end = new Date(`${startDate}T00:00:00Z`)
  end.setUTCFullYear(end.getUTCFullYear() + 1)
  end.setUTCDate(end.getUTCDate() - 1)
  return end.toISOString().slice(0, 10)
}

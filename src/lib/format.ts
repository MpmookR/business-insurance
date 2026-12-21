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

/**
 * Adds thousands commas as someone types an amount, keeping the cursor
 * after the same digit. Anything that isn't a digit is dropped.
 */
export function groupThousands(text: string, caret = text.length) {
  const digitsBeforeCaret = text.slice(0, caret).replace(/\D/g, '').length
  const digits = text.replace(/\D/g, '')
  const grouped = digits.replace(/\B(?=(\d{3})+(?!\d))/g, ',')

  let seen = 0
  let position = 0
  while (position < grouped.length && seen < digitsBeforeCaret) {
    if (/\d/.test(grouped[position])) seen += 1
    position += 1
  }
  return { text: grouped, caret: position }
}

/** A policy lasts a year, so it ends the day before its anniversary. */
export function policyEndDate(startDate: string) {
  const end = new Date(`${startDate}T00:00:00Z`)
  end.setUTCFullYear(end.getUTCFullYear() + 1)
  end.setUTCDate(end.getUTCDate() - 1)
  return end.toISOString().slice(0, 10)
}

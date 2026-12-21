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

/** A policy lasts a year, so it ends the day before its anniversary. */
export function policyEndDate(startDate: string) {
  const end = new Date(`${startDate}T00:00:00Z`)
  end.setUTCFullYear(end.getUTCFullYear() + 1)
  end.setUTCDate(end.getUTCDate() - 1)
  return end.toISOString().slice(0, 10)
}

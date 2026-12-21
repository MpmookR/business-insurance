import type { Answers } from '../model/answers'
import { answersKey, rate, type Rating } from '../model/quote'

export interface QuoteService {
  requestQuote(answers: Answers): Promise<Rating>
}

/** Stands in for a pricing API. Repeat requests share one quote. */
export class SimulatedQuoteService implements QuoteService {
  private readonly quotes = new Map<string, Promise<Rating>>()
  private readonly delayMs: number

  constructor(delayMs = 2200) {
    this.delayMs = delayMs
  }

  requestQuote(answers: Answers) {
    const key = answersKey(answers)
    const existing = this.quotes.get(key)
    if (existing) return existing

    const quote = this.generate(answers)
    this.quotes.set(key, quote)
    return quote
  }

  private async generate(answers: Answers) {
    await new Promise((resolve) => setTimeout(resolve, this.delayMs))
    return rate(answers)
  }
}

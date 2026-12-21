import type { Answers } from '../model/answers'
import { answersKey, rate, type Rating } from '../model/quote'

export interface QuoteService {
  requestQuote(
    answers: Answers,
    options?: { simulateFailure?: boolean },
  ): Promise<Rating>
}

/** Stands in for a pricing API. Repeat requests share one quote. */
export class SimulatedQuoteService implements QuoteService {
  private readonly quotes = new Map<string, Promise<Rating>>()
  private readonly delayMs: number

  constructor(delayMs = 2200) {
    this.delayMs = delayMs
  }

  requestQuote(answers: Answers, { simulateFailure = false } = {}) {
    const key = answersKey(answers)
    const existing = this.quotes.get(key)
    if (existing && !simulateFailure) return existing

    const quote = this.generate(answers, simulateFailure)
    this.quotes.set(key, quote)
    quote.catch(() => this.quotes.delete(key))
    return quote
  }

  private async generate(answers: Answers, simulateFailure: boolean) {
    await new Promise((resolve) => setTimeout(resolve, this.delayMs))
    if (simulateFailure) throw new Error('Simulated quote failure')
    return rate(answers)
  }
}

import type { Answers } from '../model/answers'
import { answersKey, rate, type Rating } from '../model/quote'

export interface QuoteService {
  requestQuote(answers: Answers): Promise<Rating>
}

/**
 * Stands in for a pricing API. Requests made while one is running share it.
 * Later ones are worked out again, so every change shows its progress.
 */
export class SimulatedQuoteService implements QuoteService {
  private readonly running = new Map<string, Promise<Rating>>()
  private readonly delayMs: number

  constructor(delayMs = 2200) {
    this.delayMs = delayMs
  }

  requestQuote(answers: Answers) {
    const key = answersKey(answers)
    const existing = this.running.get(key)
    if (existing) return existing

    const quote = this.generate(answers)
    const finish = () => this.running.delete(key)
    this.running.set(key, quote)
    quote.then(finish, finish)
    return quote
  }

  private async generate(answers: Answers) {
    await new Promise((resolve) => setTimeout(resolve, this.delayMs))
    return rate(answers)
  }
}

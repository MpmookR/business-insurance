import type { Answers } from '../model/answers'
import { answersKey, rate, type Rating } from '../model/quote'

export interface QuoteService {
  requestQuote(
    answers: Answers,
    options?: { simulateFailure?: boolean },
  ): Promise<Rating>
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

  requestQuote(answers: Answers, { simulateFailure = false } = {}) {
    const key = answersKey(answers)
    const existing = this.running.get(key)
    if (existing) return existing

    const quote = this.generate(answers, simulateFailure)
    const finish = () => this.running.delete(key)
    this.running.set(key, quote)
    quote.then(finish, finish)
    return quote
  }

  private async generate(answers: Answers, simulateFailure: boolean) {
    await new Promise((resolve) => setTimeout(resolve, this.delayMs))
    if (simulateFailure) throw new Error('Simulated quote failure')
    return rate(answers)
  }
}

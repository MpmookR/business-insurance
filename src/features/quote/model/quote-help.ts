import type { Answers } from './answers'
import { unmetRules } from './quote'
import type { QuestionStep } from './steps'

export interface QuoteHelp {
  title: string
  advice: string
  /** Where to go to change what's stopping the quote. */
  step: QuestionStep
  action: string
}

const actions: Record<QuestionStep, string> = {
  activity: 'Check your type of business',
  business: 'Check your business details',
  contact: 'Check your contact details',
  cover: 'Review your cover',
  details: 'Check your details',
}

/**
 * The way forward when there's no online quote. Cover is a choice, so people
 * are invited to change it. Facts about a business must stay true, so people
 * are only asked to check them.
 */
export function quoteHelp(answers: Answers): QuoteHelp | null {
  const steps = unmetRules(answers).map((rule) => rule.step)
  if (steps.length === 0) return null

  const step = steps[0]
  const isOnlyCover = steps.every((item) => item === 'cover')
  return {
    title: isOnlyCover
      ? 'We can’t offer an online quote for this cover'
      : 'We can’t offer an online quote for these details',
    advice: isOnlyCover
      ? 'Your progress is saved. You can review or update your cover to get a new quote.'
      : 'Your progress is saved. If anything isn’t right, update it to get a new quote.',
    step,
    action: actions[step],
  }
}

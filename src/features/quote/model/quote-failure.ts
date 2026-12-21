import type { Answers } from './answers'
import { countEmployees, type PreviousPrice, type Quote } from './quote'

type FailureReason = Extract<Quote, { status: 'failed' }>['reason']

export interface QuoteFailure {
  title: string
  cause: string
  reassurance: string
  /** Why the old price can't be used, when there is one. */
  nextStep: string | null
}

/** What to say when a quote didn't finish. Only our own faults get a sorry. */
export function quoteFailure(
  reason: FailureReason,
  answers: Answers,
  previousPrice: PreviousPrice | null,
): QuoteFailure {
  const details = previousPrice ? 'updated details' : 'details'
  const reassurance = `Your ${details} are saved. You don’t need to enter anything again.`
  const nextStep = previousPrice && explainNextStep(answers, previousPrice)

  if (reason === 'interrupted') {
    return {
      title: 'Your quote isn’t finished yet',
      cause: 'The page closed before we finished',
      reassurance,
      nextStep,
    }
  }
  return {
    title: previousPrice
      ? 'Sorry, we couldn’t update your quote'
      : 'Sorry, we couldn’t get your quote',
    cause: 'Something went wrong on our side',
    reassurance,
    nextStep,
  }
}

function explainNextStep(answers: Answers, previousPrice: PreviousPrice) {
  const employees = Number(answers.employees)
  const subject =
    employees === previousPrice.employees
      ? 'your updated details'
      : countEmployees(employees)
  return `We need a new price for ${subject} before you can continue.`
}

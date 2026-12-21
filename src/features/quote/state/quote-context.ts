import { createContext, use } from 'react'

import type { Answers } from '../model/answers'
import type { QuestionStep, View } from '../model/steps'
import type { QuoteState } from './quote-reducer'
import type { SaveStatus } from './use-autosave'

export interface QuoteContextValue {
  state: QuoteState
  saveStatus: SaveStatus
  changeAnswers: (answers: Partial<Answers>) => void
  completeStep: (step: QuestionStep) => void
  openView: (view: View) => void
  requestQuote: () => void
  acceptQuote: () => void
  pay: (cardNumber: string) => void
  restart: () => void
  /** Lets reviewers see a price update fail. Never saved. */
  failNextQuote: boolean
  setFailNextQuote: (fail: boolean) => void
}

export const QuoteContext = createContext<QuoteContextValue | null>(null)

export function useQuote() {
  const value = use(QuoteContext)
  if (!value) throw new Error('useQuote must be used inside QuoteProvider')
  return value
}

import { type Answers, emptyAnswers } from '../model/answers'
import { answersKey, type Quote } from '../model/quote'
import type { PaymentFailure, Policy } from '../model/purchase'
import {
  allQuestionsDone,
  canAccept,
  type Draft,
  hasProgress,
  isAccepted,
  type QuestionStep,
  type View,
  viewAfter,
} from '../model/steps'

export interface QuoteState extends Draft {
  view: View | 'resume'
}

export type QuoteAction =
  | { type: 'answersChanged'; answers: Partial<Answers> }
  | { type: 'stepCompleted'; step: QuestionStep }
  | { type: 'viewOpened'; view: View }
  | { type: 'quoteRequested' }
  | { type: 'quoteSettled'; quote: Extract<Quote, { answersKey: string }> }
  | { type: 'quoteAccepted'; id: string }
  | { type: 'paymentStarted' }
  | { type: 'paymentFailed'; reason: PaymentFailure }
  | { type: 'policyIssued'; policy: Policy }
  | { type: 'restarted' }

const freshState: QuoteState = {
  answers: emptyAnswers,
  completed: [],
  visited: ['activity'],
  quote: { status: 'idle' },
  previousPrice: null,
  acceptance: null,
  payment: { status: 'idle' },
  policy: null,
  view: 'activity',
}

export function initialState(saved: Draft | null): QuoteState {
  if (!saved || !hasProgress(saved)) return freshState
  return { ...saved, view: saved.policy ? 'confirmation' : 'resume' }
}

/** An edit or a new quote means the customer has to accept again. */
function cancelAcceptance(state: QuoteState): QuoteState {
  return {
    ...state,
    acceptance: state.acceptance && { ...state.acceptance, isCurrent: false },
    payment: { status: 'idle' },
  }
}

const generate = (state: QuoteState): QuoteState => ({
  ...cancelAcceptance(state),
  quote: { status: 'generating', answersKey: answersKey(state.answers) },
})

/** After a first quote, edited answers are priced again without asking. */
const refreshQuote = (state: QuoteState) =>
  state.view === 'quote' &&
  state.quote.status === 'outdated' &&
  allQuestionsDone(state)
    ? generate(state)
    : state

const open = (state: QuoteState, view: View): QuoteState =>
  refreshQuote({
    ...state,
    view,
    visited: state.visited.includes(view)
      ? state.visited
      : [...state.visited, view],
  })

/** A price never outlives the answers behind it. */
function changeAnswers(current: QuoteState, answers: Answers): QuoteState {
  if (current.policy || current.payment.status === 'processing') return current
  if (JSON.stringify(answers) === JSON.stringify(current.answers)) {
    return current
  }
  const state = cancelAcceptance(current)
  const { quote } = state
  const isStillPriced =
    'answersKey' in quote && quote.answersKey === answersKey(answers)
  if (quote.status === 'idle' || isStillPriced) return { ...state, answers }
  return {
    ...state,
    answers,
    quote: { status: 'outdated' },
    previousPrice:
      quote.status === 'ready'
        ? {
            monthlyPrice: quote.monthlyPrice,
            employees: Number(state.answers.employees),
          }
        : state.previousPrice,
  }
}

export function quoteReducer(
  state: QuoteState,
  action: QuoteAction,
): QuoteState {
  switch (action.type) {
    case 'answersChanged':
      return refreshQuote(
        changeAnswers(state, { ...state.answers, ...action.answers }),
      )
    case 'stepCompleted': {
      const completed = state.completed.includes(action.step)
        ? state.completed
        : [...state.completed, action.step]
      const next = { ...state, completed }
      return open(next, viewAfter(next, action.step))
    }
    case 'viewOpened':
      return open(state, action.view)
    case 'quoteRequested':
      return state.quote.status === 'generating' ? state : generate(state)
    case 'quoteSettled':
      // A late reply for older answers must never replace the current quote.
      return state.quote.status === 'generating' &&
        state.quote.answersKey === action.quote.answersKey
        ? { ...state, quote: action.quote }
        : state
    case 'quoteAccepted':
      return canAccept(state)
        ? open(
            {
              ...state,
              acceptance: { id: action.id, isCurrent: true },
              payment: { status: 'idle' },
            },
            'pay',
          )
        : state
    case 'paymentStarted':
      return isAccepted(state) && !state.policy
        ? { ...state, payment: { status: 'processing' } }
        : state
    case 'paymentFailed':
      return state.payment.status === 'processing'
        ? { ...state, payment: { status: 'failed', reason: action.reason } }
        : state
    case 'policyIssued':
      return state.payment.status === 'processing'
        ? open(
            {
              ...state,
              payment: { status: 'idle' },
              policy: action.policy,
            },
            'confirmation',
          )
        : state
    case 'restarted':
      return freshState
  }
}

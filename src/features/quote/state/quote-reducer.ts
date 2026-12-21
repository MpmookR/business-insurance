import { type Answers, emptyAnswers } from '../model/answers'
import { answersKey, type Quote } from '../model/quote'
import {
  type Draft,
  hasProgress,
  type QuestionStep,
  type View,
  viewAfter,
} from '../model/steps'

export interface QuoteState extends Draft {
  view: View | 'resume'
}

export type QuoteAction =
  | { type: 'answersChanged'; answers: Answers }
  | { type: 'stepCompleted'; step: QuestionStep }
  | { type: 'viewOpened'; view: View }
  | { type: 'quoteRequested' }
  | { type: 'quoteSettled'; quote: Extract<Quote, { answersKey: string }> }
  | { type: 'restarted' }

const freshState: QuoteState = {
  answers: emptyAnswers,
  completed: [],
  quote: { status: 'idle' },
  view: 'activity',
}

export const initialState = (saved: Draft | null): QuoteState =>
  saved && hasProgress(saved) ? { ...saved, view: 'resume' } : freshState

export function quoteReducer(
  state: QuoteState,
  action: QuoteAction,
): QuoteState {
  switch (action.type) {
    case 'answersChanged': {
      const unchanged =
        state.quote.status !== 'idle' &&
        state.quote.answersKey === answersKey(action.answers)
      return {
        ...state,
        answers: action.answers,
        quote: unchanged ? state.quote : { status: 'idle' },
      }
    }
    case 'stepCompleted': {
      const completed = state.completed.includes(action.step)
        ? state.completed
        : [...state.completed, action.step]
      const next = { ...state, completed }
      return { ...next, view: viewAfter(next, action.step) }
    }
    case 'viewOpened':
      return { ...state, view: action.view }
    case 'quoteRequested':
      return {
        ...state,
        view: 'quote',
        quote: { status: 'generating', answersKey: answersKey(state.answers) },
      }
    case 'quoteSettled':
      // A late reply for older answers must never replace the current quote.
      return state.quote.status === 'generating' &&
        state.quote.answersKey === action.quote.answersKey
        ? { ...state, quote: action.quote }
        : state
    case 'restarted':
      return freshState
  }
}

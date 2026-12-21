import {
  type ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useReducer,
  useState,
} from 'react'

import type { Answers } from '../model/answers'
import { answersKey } from '../model/quote'
import { hasProgress, type QuestionStep, type View } from '../model/steps'
import type { DraftStorage } from '../services/draft-storage'
import type { QuoteService } from '../services/quote-service'
import { QuoteContext } from './quote-context'
import { initialState, quoteReducer } from './quote-reducer'
import { useViewHistory } from './use-view-history'

interface QuoteProviderProps {
  children: ReactNode
  quoteService: QuoteService
  draftStorage: DraftStorage
}

export function QuoteProvider({
  children,
  quoteService,
  draftStorage,
}: QuoteProviderProps) {
  const [state, dispatch] = useReducer(quoteReducer, draftStorage, (storage) =>
    initialState(storage.load()),
  )
  const [failNextQuote, setFailNextQuote] = useState(false)
  const { answers, completed, quote } = state

  useEffect(() => {
    const draft = { answers, completed, quote }
    if (hasProgress(draft)) draftStorage.save(draft)
    else draftStorage.clear()
  }, [answers, completed, quote, draftStorage])

  const openView = useCallback(
    (view: View) => dispatch({ type: 'viewOpened', view }),
    [],
  )
  useViewHistory(state, openView)

  const requestQuote = useCallback(async () => {
    if (quote.status === 'generating') return
    const key = answersKey(answers)
    dispatch({ type: 'quoteRequested' })
    setFailNextQuote(false)
    try {
      const rating = await quoteService.requestQuote(answers, {
        simulateFailure: failNextQuote,
      })
      dispatch({ type: 'quoteSettled', quote: { ...rating, answersKey: key } })
    } catch {
      dispatch({
        type: 'quoteSettled',
        quote: { status: 'failed', answersKey: key, reason: 'error' },
      })
    }
  }, [answers, quote.status, quoteService, failNextQuote])

  const value = useMemo(
    () => ({
      state,
      openView,
      requestQuote,
      failNextQuote,
      setFailNextQuote,
      changeAnswers: (next: Answers) =>
        dispatch({ type: 'answersChanged', answers: next }),
      completeStep: (step: QuestionStep) =>
        dispatch({ type: 'stepCompleted', step }),
      restart: () => {
        setFailNextQuote(false)
        dispatch({ type: 'restarted' })
      },
    }),
    [state, openView, requestQuote, failNextQuote],
  )

  return <QuoteContext value={value}>{children}</QuoteContext>
}

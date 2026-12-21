import {
  type ReactNode,
  useCallback,
  useEffect,
  useEffectEvent,
  useMemo,
  useReducer,
  useState,
} from 'react'

import type { Answers } from '../model/answers'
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
  const { answers, completed, visited, quote, previousPrice } = state

  useEffect(() => {
    const draft = { answers, completed, visited, quote, previousPrice }
    if (hasProgress(draft)) draftStorage.save(draft)
    else draftStorage.clear()
  }, [answers, completed, visited, quote, previousPrice, draftStorage])

  const openView = useCallback(
    (view: View) => dispatch({ type: 'viewOpened', view }),
    [],
  )
  useViewHistory(state, openView)

  const askForPrice = useEffectEvent((key: string) =>
    quoteService.requestQuote(answers, { simulateFailure: failNextQuote }).then(
      (rating) =>
        dispatch({
          type: 'quoteSettled',
          quote: { ...rating, answersKey: key },
        }),
      () => {
        dispatch({
          type: 'quoteSettled',
          quote: { status: 'failed', answersKey: key, reason: 'error' },
        })
        setFailNextQuote(false)
      },
    ),
  )

  const generatingKey = quote.status === 'generating' ? quote.answersKey : null
  useEffect(() => {
    if (generatingKey) void askForPrice(generatingKey)
  }, [generatingKey])

  const value = useMemo(
    () => ({
      state,
      openView,
      requestQuote: () => dispatch({ type: 'quoteRequested' }),
      failNextQuote,
      setFailNextQuote,
      changeAnswers: (next: Partial<Answers>) =>
        dispatch({ type: 'answersChanged', answers: next }),
      completeStep: (step: QuestionStep) =>
        dispatch({ type: 'stepCompleted', step }),
      restart: () => {
        setFailNextQuote(false)
        dispatch({ type: 'restarted' })
      },
    }),
    [state, openView, failNextQuote],
  )

  return <QuoteContext value={value}>{children}</QuoteContext>
}

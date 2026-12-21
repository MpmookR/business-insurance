import {
  type ReactNode,
  useCallback,
  useEffect,
  useEffectEvent,
  useMemo,
  useReducer,
} from 'react'

import type { Answers } from '../model/answers'
import { type QuestionStep, type View } from '../model/steps'
import type { DraftStorage } from '../services/draft-storage'
import {
  CardDeclinedError,
  type PurchaseService,
} from '../services/purchase-service'
import type { QuoteService } from '../services/quote-service'
import { QuoteContext } from './quote-context'
import { initialState, quoteReducer } from './quote-reducer'
import { useAutosave } from './use-autosave'
import { useViewHistory } from './use-view-history'

interface QuoteProviderProps {
  children: ReactNode
  quoteService: QuoteService
  purchaseService: PurchaseService
  draftStorage: DraftStorage
}

export function QuoteProvider({
  children,
  quoteService,
  purchaseService,
  draftStorage,
}: QuoteProviderProps) {
  const [state, dispatch] = useReducer(quoteReducer, draftStorage, (storage) =>
    initialState(storage.load()),
  )
  const { answers, quote, acceptance, payment } = state

  const saveStatus = useAutosave(state, draftStorage)

  const openView = useCallback(
    (view: View) => dispatch({ type: 'viewOpened', view }),
    [],
  )
  useViewHistory(state, openView)

  const askForPrice = useEffectEvent((key: string) =>
    quoteService.requestQuote(answers).then(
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
      },
    ),
  )

  const generatingKey = quote.status === 'generating' ? quote.answersKey : null
  useEffect(() => {
    if (generatingKey) void askForPrice(generatingKey)
  }, [generatingKey])

  const pay = useCallback(
    (cardNumber: string) => {
      if (quote.status !== 'ready' || !acceptance?.isCurrent) return
      if (payment.status === 'processing') return
      dispatch({ type: 'paymentStarted' })
      purchaseService
        .purchase({
          purchaseId: acceptance.id,
          cardNumber,
          amount: quote.monthlyPrice,
        })
        .then(
          (policy) => dispatch({ type: 'policyIssued', policy }),
          (error: unknown) =>
            dispatch({
              type: 'paymentFailed',
              reason: error instanceof CardDeclinedError ? 'declined' : 'error',
            }),
        )
    },
    [quote, acceptance, payment.status, purchaseService],
  )

  const value = useMemo(
    () => ({
      state,
      saveStatus,
      openView,
      requestQuote: () => dispatch({ type: 'quoteRequested' }),
      changeAnswers: (next: Partial<Answers>) =>
        dispatch({ type: 'answersChanged', answers: next }),
      completeStep: (step: QuestionStep) =>
        dispatch({ type: 'stepCompleted', step }),
      acceptQuote: () =>
        dispatch({ type: 'quoteAccepted', id: String(Date.now()) }),
      pay,
      restart: () => {
        dispatch({ type: 'restarted' })
      },
    }),
    [state, saveStatus, openView, pay],
  )

  return <QuoteContext value={value}>{children}</QuoteContext>
}

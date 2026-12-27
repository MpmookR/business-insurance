import { render, screen } from '@testing-library/react'
import userEvent, { type UserEvent } from '@testing-library/user-event'
import { expect } from 'vitest'
import { axe } from 'vitest-axe'

import {
  LocalDraftStorage,
  QuoteFlow,
  QuoteProvider,
  SimulatedPurchaseService,
  SimulatedQuoteService,
} from '@/features/quote'
import { answersKey } from '@/features/quote/model/quote'
import type { PurchaseService } from '@/features/quote/services/purchase-service'
import type { Draft } from '@/features/quote/model/steps'

import { sampleAnswers } from './sample-business'

export const storage = new LocalDraftStorage()

export const allDone: Draft = {
  answers: sampleAnswers,
  completed: ['activity', 'business', 'contact', 'cover', 'details'],
  visited: [],
  quote: { status: 'idle' },
  previousPrice: null,
  acceptance: null,
  payment: { status: 'idle' },
  policy: null,
}

export function renderFlow(
  saved?: Draft,
  purchaseService: PurchaseService = new SimulatedPurchaseService(20),
) {
  localStorage.clear()
  window.history.replaceState(null, '', '/')
  if (saved) storage.save(saved)
  const user = userEvent.setup()
  const view = render(
    <QuoteProvider
      // Long enough to check the "working it out" stage on a busy computer.
      quoteService={new SimulatedQuoteService(200)}
      purchaseService={purchaseService}
      draftStorage={storage}
    >
      <QuoteFlow />
    </QuoteProvider>,
  )
  return { user, ...view }
}

export const heading = (name: string) =>
  screen.findByRole('heading', { level: 1, name })
export const priceHeading = (name: string) =>
  screen.findByRole('heading', { level: 2, name })
export const button = (name: string | RegExp) =>
  screen.getByRole('button', { name })

/** Rise & Crumb, back on its £65 quote. */
export async function renderQuote() {
  const view = renderFlow({
    ...allDone,
    quote: {
      status: 'ready',
      answersKey: answersKey(sampleAnswers),
      monthlyPrice: 65,
    },
  })
  await view.user.click(button('See my quote'))
  await priceHeading('Your price')
  return view
}

export async function expectAccessible(container: HTMLElement) {
  expect(await axe(container)).toHaveNoViolations()
}

/** Uses the reviewers' switch, so the tests prove that it works. */
export async function failNextQuote(user: UserEvent) {
  await user.click(button('Demo controls'))
  await user.click(button('See a price update fail'))
  await user.click(failureSwitch())
}

export const failureSwitch = () =>
  screen.getByRole('checkbox', { name: 'Make the next price update fail' })

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect } from 'vitest'
import { axe } from 'vitest-axe'

import {
  LocalDraftStorage,
  QuoteFlow,
  QuoteProvider,
  SimulatedQuoteService,
} from '@/features/quote'
import { answersKey } from '@/features/quote/model/quote'
import type { Draft } from '@/features/quote/model/steps'

import { willowBakery } from './willow-bakery'

export const storage = new LocalDraftStorage()

export const allDone: Draft = {
  answers: willowBakery,
  completed: ['activity', 'business', 'contact', 'cover', 'details'],
  visited: [],
  quote: { status: 'idle' },
  previousPrice: null,
}

export function renderFlow(saved?: Draft) {
  localStorage.clear()
  window.history.replaceState(null, '', '/')
  if (saved) storage.save(saved)
  const user = userEvent.setup()
  const view = render(
    <QuoteProvider
      quoteService={new SimulatedQuoteService(20)}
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

/** Willow Bakery, back on its £65 quote. */
export async function renderQuote() {
  const view = renderFlow({
    ...allDone,
    quote: {
      status: 'ready',
      answersKey: answersKey(willowBakery),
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

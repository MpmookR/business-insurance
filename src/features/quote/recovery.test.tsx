import { act, screen } from '@testing-library/react'
import { expect, test } from 'vitest'

import {
  allDone,
  button,
  expectAccessible,
  failNextQuote,
  heading,
  priceHeading,
  renderFlow,
  storage,
} from '@/test/render-flow'
import { sampleAnswers } from '@/test/sample-business'

test('keeps an invalid employee count so it can be corrected', async () => {
  const { user } = renderFlow({
    ...allDone,
    answers: { ...sampleAnswers, employees: '' },
    completed: ['activity', 'business', 'contact', 'cover'],
  })
  await user.click(button('Continue application'))
  const employees = screen.getByLabelText('How many employees do you have?')
  await user.type(employees, '2.5')
  await user.click(button('Next'))
  expect(employees).toHaveValue('2.5')
  expect(employees).toHaveFocus()
  expect(employees).toHaveAccessibleDescription(/whole number/)
})

test('keeps answers when going back, including with the browser', async () => {
  const { user } = renderFlow({
    ...allDone,
    completed: ['activity', 'business'],
  })
  await user.click(button('Continue application'))
  await heading('Who should we contact?')
  await user.click(button('Back'))
  await heading('Tell us about your business')
  expect(screen.getByLabelText('Postcode')).toHaveValue('BS1 9ZZ')
  act(() => window.history.back())
  await heading('Who should we contact?')
  expect(screen.getByLabelText('First name')).toHaveValue('Robin')
})

test('welcomes a returning customer back to the next unfinished step', async () => {
  const { user, container } = renderFlow({
    ...allDone,
    completed: ['activity', 'business', 'contact'],
  })
  await heading('Welcome back, Robin')
  expect(screen.getByText('Step 4 of 9')).toBeVisible()
  await expectAccessible(container)
  await user.click(button('Continue application'))
  await heading('What would you like to protect?')
})

test('starting again needs confirming, then clears the draft', async () => {
  const { user } = renderFlow(allDone)
  await user.click(button('Start a new application'))
  await user.click(button('Keep my answers'))
  await heading('Welcome back, Robin')
  expect(storage.load()).not.toBeNull()

  await user.click(button('Start a new application'))
  await user.click(button('Delete and start again'))
  await heading('What does your business do?')
  expect(screen.getByRole('combobox')).toHaveValue('')
  expect(storage.load()).toBeNull()
})

test('a failed quote shows no price, keeps the answers and can be retried', async () => {
  const { user, container } = renderFlow(allDone)
  await user.click(button('Continue application'))
  await failNextQuote(user)
  await user.click(screen.getAllByRole('button', { name: 'Get my price' })[0])
  await priceHeading('Sorry, we couldn’t get your quote')
  expect(screen.queryByText('£65')).not.toBeInTheDocument()
  expect(storage.load()?.answers).toEqual(sampleAnswers)
  await expectAccessible(container)
  await user.click(button('Try again'))
  await priceHeading('Your price')
})

test('demo controls explain each failure and can clear everything', async () => {
  const { user, container } = renderFlow(allDone)
  await user.click(button('Demo controls'))
  for (const topic of [
    'Start over',
    'See a price update fail',
    'See a payment fail',
  ]) {
    await user.click(button(topic))
    expect(button(topic)).toHaveAttribute('aria-expanded', 'true')
  }
  expect(
    screen.getByText(/choose “Test card: card is declined”/),
  ).toBeInTheDocument()
  await expectAccessible(container)

  await user.click(button('Clear everything'))
  await heading('What does your business do?')
  expect(storage.load()?.answers.businessName ?? '').toBe('')
})

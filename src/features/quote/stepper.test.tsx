import { screen, within } from '@testing-library/react'
import { expect, test } from 'vitest'

import {
  allDone,
  button,
  expectAccessible,
  heading,
  priceHeading,
  renderFlow,
  renderQuote,
} from '@/test/render-flow'

// Without CSS, the desktop list and the phone version are both on the page.
const steps = () => within(screen.getByRole('navigation', { name: 'Progress' }))
const step = (name: string) => steps().getByRole('button', { name })

test('opens any step already reached and keeps later ones locked', async () => {
  const { user, container } = renderFlow({
    ...allDone,
    completed: ['activity', 'business', 'contact'],
  })
  await user.click(button('Continue application'))
  await heading('What would you like to protect?')
  expect(step('Your quote')).toBeDisabled()
  expect(step('A few more details')).toBeDisabled()

  await user.click(step('Your business, done'))
  await heading('What does your business do?')
  await user.click(step('Contact, done'))
  await heading('Who should we contact?')
  await expectAccessible(container)
  await user.click(step('Your cover, needs attention'))
  await heading('What would you like to protect?')
})

test('warns about a step only after it is left unfinished', async () => {
  const { user, container } = renderFlow({
    ...allDone,
    answers: { ...allDone.answers, email: '' },
    completed: ['activity', 'business'],
  })
  await user.click(button('Continue application'))
  await heading('Who should we contact?')
  expect(step('Contact')).toHaveAttribute('aria-current', 'step')
  await user.click(button('Back'))
  await heading('Tell us about your business')
  expect(step('Contact, needs attention')).toBeEnabled()
  await expectAccessible(container)
})

test('changing an answer from the step list updates the price', async () => {
  const { user } = await renderQuote()
  await user.click(step('Your cover, done'))
  await user.click(step('A few more details, done'))
  const employees = screen.getByLabelText('How many employees do you have?')
  await user.clear(employees)
  expect(step('Your quote')).toBeDisabled()
  await user.type(employees, '4')
  await user.click(button('Save and return to your quote'))
  await priceHeading('Working out your new price')
  await priceHeading('Your price')
  expect(screen.getByText('£82')).toBeVisible()
})

test('the phone progress bar opens the same steps', async () => {
  const { user, container } = await renderQuote()
  const toggle = button(/Step 6 of 9/)
  await user.click(toggle)
  expect(toggle).toHaveAttribute('aria-expanded', 'true')
  await expectAccessible(container)
  await user.click(
    steps().getAllByRole('button', { name: 'Your cover, done' })[1],
  )
  expect(await heading('What would you like to protect?')).toHaveFocus()
  expect(button(/Step 4 of 9/)).toHaveAttribute('aria-expanded', 'false')
})

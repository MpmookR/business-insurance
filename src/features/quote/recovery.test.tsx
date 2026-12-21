import { act, screen, waitFor } from '@testing-library/react'
import { expect, test } from 'vitest'

import {
  allDone,
  button,
  expectAccessible,
  heading,
  renderFlow,
  storage,
} from '@/test/render-flow'
import { willowBakery } from '@/test/willow-bakery'

test('keeps an invalid employee count so it can be corrected', async () => {
  const { user } = renderFlow({
    ...allDone,
    answers: { ...willowBakery, employees: '' },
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
  expect(screen.getByLabelText('Postcode')).toHaveValue('BS1 4QA')
  act(() => window.history.back())
  await heading('Who should we contact?')
  expect(screen.getByLabelText('Full name')).toHaveValue('Alex Morgan')
})

test('an edit from the summary returns there with the other answers', async () => {
  const { user } = renderFlow(allDone)
  await user.click(button('Continue application'))
  await user.click(button('Edit contact'))
  const name = await screen.findByLabelText('Full name')
  await user.clear(name)
  await user.type(name, 'Sam Morgan')
  await user.click(button('Save and return to your answers'))
  await heading('Check your answers')
  expect(screen.getByText('Sam Morgan')).toBeVisible()
  expect(screen.getByText('Willow Bakery')).toBeVisible()
})

test('welcomes a returning customer back to the next unfinished step', async () => {
  const { user, container } = renderFlow({
    ...allDone,
    completed: ['activity', 'business', 'contact'],
  })
  await heading('Welcome back, Alex')
  expect(screen.getByText('Step 4 of 6')).toBeVisible()
  await expectAccessible(container)
  await user.click(button('Continue application'))
  await heading('What would you like to protect?')
})

test('starting again needs confirming, then clears the draft', async () => {
  const { user } = renderFlow(allDone)
  await user.click(button('Start a new application'))
  await user.click(button('Keep my answers'))
  await heading('Welcome back, Alex')
  expect(storage.load()).not.toBeNull()

  await user.click(button('Start a new application'))
  await user.click(button('Delete and start again'))
  await heading('What kind of business do you run?')
  expect(screen.getByRole('combobox')).toHaveValue('')
  expect(storage.load()).toBeNull()
})

test('a failed quote shows no price, keeps the answers and can be retried', async () => {
  const { user, container } = renderFlow(allDone)
  await user.click(button('Continue application'))
  await user.click(screen.getByText('Demo controls'))
  await user.click(screen.getByLabelText('Make the next quote fail'))
  await user.click(button('Get my price'))
  await heading('We couldn’t finish your quote')
  expect(screen.queryByText('£65')).not.toBeInTheDocument()
  expect(storage.load()?.answers).toEqual(willowBakery)
  await expectAccessible(container)
  await user.click(button('Try again'))
  await heading('Your quote for Willow Bakery')
})

test('says so when there is no online price, and a new answer drops the old quote', async () => {
  const { user, container } = renderFlow({
    ...allDone,
    answers: { ...willowBakery, employees: '3' },
  })
  await user.click(button('Continue application'))
  await user.click(button('Get my price'))
  await heading('We can’t price this online')
  expect(screen.getByText(/online price for 3 employees/)).toBeVisible()
  await expectAccessible(container)

  await user.click(button('Change your answers'))
  await user.click(button('Edit a few more details'))
  await user.clear(screen.getByLabelText('How many employees do you have?'))
  await waitFor(() => expect(storage.load()?.quote.status).toBe('idle'))
})

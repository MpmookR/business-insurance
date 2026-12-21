import { screen, within } from '@testing-library/react'
import type { UserEvent } from '@testing-library/user-event'
import { expect, test } from 'vitest'

import {
  button,
  expectAccessible,
  failNextQuote,
  failureSwitch,
  priceHeading,
  renderQuote,
  storage,
} from '@/test/render-flow'

async function saveEmployees(user: UserEvent, count: string) {
  await user.click(button('Edit a few more details'))
  const employees = screen.getByLabelText('How many employees do you have?')
  await user.clear(employees)
  await user.type(employees, count)
  await user.click(button('Save changes'))
}

test('correcting 2 employees to 4 updates the price on the same page', async () => {
  const { user, container } = await renderQuote()
  await user.click(button('Edit a few more details'))
  expect(screen.getByLabelText('How many employees do you have?')).toHaveFocus()
  await expectAccessible(container)
  await user.click(button('Cancel'))

  await saveEmployees(user, '4')
  expect(await priceHeading('Working out your new price')).toHaveFocus()
  expect(screen.queryByText('No longer valid')).not.toBeInTheDocument()
  await expectAccessible(container)

  await priceHeading('Your price')
  const panel = within(screen.getByRole('region', { name: 'Your price' }))
  expect(panel.getByText('£82')).toBeVisible()
  expect(panel.getByText('£65')).toBeVisible()
  expect(panel.getByText('4 employees instead of 2')).toBeVisible()
  expect(screen.getByText('Willow Bakery')).toBeVisible()
  await expectAccessible(container)
})

test('cancelling an edit keeps the quote and returns focus', async () => {
  const { user } = await renderQuote()
  await user.click(button('Edit a few more details'))
  const employees = screen.getByLabelText('How many employees do you have?')
  await user.clear(employees)
  await user.type(employees, '4')
  await user.click(button('Cancel'))
  expect(button('Edit a few more details')).toHaveFocus()
  expect(screen.getByText('£65')).toBeVisible()
  expect(storage.load()?.answers.employees).toBe('2')
})

test('an invalid edit is explained in place and does not touch the quote', async () => {
  const { user } = await renderQuote()
  await saveEmployees(user, '-1')
  const employees = screen.getByLabelText('How many employees do you have?')
  expect(employees).toHaveValue('-1')
  expect(employees).toHaveAccessibleDescription(/minus/)
  expect(storage.load()?.quote.status).toBe('ready')
})

test('an edit that cannot change the price keeps the quote', async () => {
  const { user } = await renderQuote()
  await user.click(button('Edit contact'))
  const name = screen.getByLabelText('First name')
  await user.clear(name)
  await user.type(name, 'Sam')
  await user.click(button('Save changes'))
  expect(screen.getByText('Sam Morgan')).toBeVisible()
  expect(storage.load()?.quote.status).toBe('ready')
  expect(button('Edit contact')).toHaveFocus()
})

test('a failed recalculation keeps the correction and blocks the old price', async () => {
  const { user } = await renderQuote()
  await failNextQuote(user)
  await saveEmployees(user, '4')
  await priceHeading('Sorry, we couldn’t update your quote')
  expect(screen.getByText('No longer valid')).toBeVisible()
  expect(screen.getByText(/new price for 4 employees/)).toBeVisible()
  expect(storage.load()?.answers.employees).toBe('4')
  expect(
    screen.queryByRole('button', { name: /Continue at/ }),
  ).not.toBeInTheDocument()
  expect(failureSwitch()).not.toBeChecked()
  await user.click(button('Try again'))
  await priceHeading('Your price')
  expect(screen.getByText('£82')).toBeVisible()
})

test('3 employees has no online price until it is corrected', async () => {
  const { user, container } = await renderQuote()
  await saveEmployees(user, '3')
  await priceHeading('We can’t offer an online quote for these details')
  expect(screen.getByText(/online quote for 3 employees/)).toBeVisible()
  expect(
    screen.getByText(/For this demo, you can use 2 or 4 employees/),
  ).toBeVisible()
  await expectAccessible(container)
  await saveEmployees(user, '4')
  await priceHeading('Your price')
  expect(screen.getByText(/£17 more a month/)).toBeVisible()
})

test('not trading yet turns off the year, without losing it', async () => {
  const { user } = await renderQuote()
  await user.click(button('Edit business details'))
  const year = screen.getByLabelText('What year did you start trading?')
  await user.click(screen.getByLabelText('I haven’t started trading yet'))
  expect(year).toBeDisabled()
  await user.click(button('Save changes'))
  await priceHeading('We can’t offer an online quote for these details')
  expect(screen.getByText('Not trading yet')).toBeVisible()

  await user.click(button('Edit business details'))
  await user.click(screen.getByLabelText('I haven’t started trading yet'))
  expect(screen.getByLabelText('What year did you start trading?')).toHaveValue(
    '2023',
  )
  await user.click(button('Save changes'))
  await priceHeading('Your price')
})

test('changing back to an earlier answer shows the price being worked out', async () => {
  const { user } = await renderQuote()
  for (const [employees, price] of [
    ['4', '£82'],
    ['2', '£65'],
    ['4', '£82'],
  ]) {
    await saveEmployees(user, employees)
    await priceHeading('Working out your new price')
    await priceHeading('Your price')
    const panel = within(screen.getByRole('region', { name: 'Your price' }))
    expect(panel.getByText(price)).toBeVisible()
  }
})

test('one cover alone leads straight back to choosing both', async () => {
  const { user, container } = await renderQuote()
  await user.click(button('Edit what you’re covered for'))
  await user.click(screen.getByRole('checkbox', { name: /Your equipment/ }))
  await user.click(button('Save changes'))
  await priceHeading('We can’t offer an online quote for this cover')
  expect(screen.getByText(/require both public liability/)).toBeVisible()
  await expectAccessible(container)

  await user.click(button('Review your cover'))
  expect(screen.getByRole('checkbox', { name: /Your customers/ })).toHaveFocus()
  await user.click(screen.getByRole('checkbox', { name: /Your equipment/ }))
  await user.click(button('Save changes'))
  await priceHeading('Your price')
  expect(screen.getByText('£65')).toBeVisible()
})

import { screen } from '@testing-library/react'
import { expect, test } from 'vitest'

import {
  button,
  expectAccessible,
  heading,
  priceHeading,
  renderFlow,
} from '@/test/render-flow'

test('goes from the first question to an £82 policy', async () => {
  const { user, container } = renderFlow()
  const next = () => user.click(button('Next'))
  const type = (label: string, text: string) =>
    user.type(screen.getByLabelText(label), text)

  await heading('What does your business do?')
  await next()
  expect(
    screen.getByText('Choose the type of business from the list'),
  ).toBeVisible()
  await expectAccessible(container)
  await user.type(screen.getByRole('combobox'), 'cake')
  await expectAccessible(container)
  await user.keyboard('{ArrowDown}{Enter}')
  expect(screen.getByRole('combobox')).toHaveValue(
    'Retail bakery selling bread, cakes and pastries',
  )
  await next()

  expect(await heading('Tell us about your business')).toHaveFocus()
  await type('Business name', 'Willow Bakery')
  await next()
  expect(screen.getByLabelText('Building and street')).toHaveFocus()
  expect(screen.getByLabelText('Business name')).toHaveValue('Willow Bakery')
  expect(screen.getByText('Enter the year you started trading')).toBeVisible()
  await expectAccessible(container)
  await type('Building and street', '24 Willow Lane')
  await type('Town or city', 'Bristol')
  await type('Postcode', 'BS1 4QA')
  await user.click(screen.getByLabelText('A shop'))
  await next()
  expect(
    screen.getByText('Choose whether you own or lease your shop'),
  ).toBeVisible()
  await user.click(screen.getByLabelText('Lease'))
  await type('What year did you start trading?', '2023')
  await next()

  await heading('Who should we contact?')
  await type('First name', 'Alex')
  await type('Last name', 'Morgan')
  await type('Email address', 'alex@willowbakery.example')
  await expectAccessible(container)
  await next()

  await heading('What would you like to protect?')
  await user.click(screen.getByRole('checkbox', { name: /Public liability/ }))
  await user.click(screen.getByRole('checkbox', { name: /Business equipment/ }))
  expect(screen.getByText('2 covers selected')).toBeVisible()
  expect(
    screen.getByText(/even if your fridge or freezer breaks down/),
  ).toBeVisible()
  await expectAccessible(container)
  expect(screen.getByRole('heading', { name: 'Good to know' })).toBeVisible()
  expect(
    screen.getByText(/This policy doesn’t cover stock spoilage/),
  ).toBeVisible()
  await user.click(button('Continue with 2 covers'))

  await heading('A few more details')
  await type('How many employees do you have?', '2')
  await type('What is your yearly turnover?', '180000')
  expect(screen.getByLabelText('What is your yearly turnover?')).toHaveValue(
    '180,000',
  )
  await user.click(screen.getByLabelText('No'))
  await expectAccessible(container)
  await next()

  await heading('Your quote for Willow Bakery')
  expect(screen.getByText('24 Willow Lane, Bristol, BS1 4QA')).toBeVisible()
  expect(screen.queryByText('£65')).not.toBeInTheDocument()
  await expectAccessible(container)
  await user.click(screen.getAllByRole('button', { name: 'Get my price' })[0])

  expect(await priceHeading('Working out your price')).toHaveFocus()
  expect(screen.queryByText('£65')).not.toBeInTheDocument()
  await priceHeading('Your price')
  expect(screen.getByText('£65')).toBeVisible()
  expect(screen.getByText('£1,000,000')).toBeVisible()
  expect(screen.getByText('£15,000')).toBeVisible()
  expect(screen.getByText('£250')).toBeVisible()
  expect(
    screen.getByRole('heading', { name: 'Not covered: Stock spoilage' }),
  ).toBeVisible()
  await expectAccessible(container)
  const spoilage = button('Not covered: Stock spoilage')
  expect(spoilage).toHaveAttribute('aria-expanded', 'false')
  await user.click(spoilage)
  expect(spoilage).toHaveAttribute('aria-expanded', 'true')
  expect(
    screen.getByText(/even if your fridge or freezer breaks down/),
  ).toBeVisible()

  await user.click(button('Edit a few more details'))
  await user.clear(screen.getByLabelText('How many employees do you have?'))
  await type('How many employees do you have?', '4')
  expect(
    screen.queryByRole('button', { name: /Continue at/ }),
  ).not.toBeInTheDocument()
  await user.click(button('Save changes'))
  await priceHeading('Your price')
  await user.click(
    screen.getAllByRole('button', { name: 'Continue at £82 a month' })[0],
  )

  await heading('Review and accept your quote')
  expect(
    screen.getByRole('heading', {
      name: 'Before you accept: what isn’t covered',
    }),
  ).toBeVisible()
  expect(
    screen.getByText(/This policy doesn’t cover stock spoilage/),
  ).toBeVisible()
  expect(screen.getByText('£984')).toBeVisible()
  await user.click(screen.getByLabelText(/We have 4 employees/))
  await user.click(screen.getByLabelText(/I accept this quote at £82 a month/))
  await user.click(button('Accept and go to payment'))

  await heading('Pay your first £82')
  expect(screen.getByLabelText('Name on card')).toHaveValue('Alex Morgan')
  await user.click(screen.getByLabelText(/Test card: payment works/))
  await user.click(button('Pay £82'))

  expect(await heading('Willow Bakery is covered')).toHaveFocus()
  expect(screen.getByText('DEMO-WB-001')).toBeVisible()
  expect(screen.getByText('Active demo policy')).toBeVisible()
  expect(screen.getByText('7 December 2026 to 6 December 2027')).toBeVisible()
  expect(screen.getByText('£82 on 7 December 2026')).toBeVisible()
  expect(screen.getByText('£902, in 11 monthly payments of £82')).toBeVisible()
  await expectAccessible(container)
}, 30_000)

test('the main button looks inactive until the answers are complete', async () => {
  const { user } = renderFlow()
  await heading('What does your business do?')
  const next = button('Next')
  expect(next).toHaveAttribute('aria-disabled', 'true')

  await user.click(next)
  expect(
    screen.getByText('Choose the type of business from the list'),
  ).toBeVisible()

  await user.type(screen.getByRole('combobox'), 'bakery')
  await user.click(await screen.findByRole('option', { name: /Retail bakery/ }))
  expect(button('Next')).toHaveAttribute('aria-disabled', 'false')
})

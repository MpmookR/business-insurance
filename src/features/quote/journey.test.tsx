import { screen } from '@testing-library/react'
import { expect, test } from 'vitest'

import {
  button,
  expectAccessible,
  heading,
  priceHeading,
  renderFlow,
} from '@/test/render-flow'

test('goes from the first question to the £65 quote', async () => {
  const { user, container } = renderFlow()
  const next = () => user.click(button('Next'))
  const type = (label: string, text: string) =>
    user.type(screen.getByLabelText(label), text)

  await heading('What kind of business do you run?')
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
  await user.click(screen.getByLabelText(/One leased shop/))
  await type('What year did you start trading?', '2023')
  await next()

  await heading('Who should we contact?')
  await type('Full name', 'Alex Morgan')
  await type('Email address', 'alex@willowbakery.example')
  await expectAccessible(container)
  await next()

  await heading('What would you like to protect?')
  await user.click(screen.getByRole('checkbox', { name: /Public liability/ }))
  await user.click(screen.getByRole('checkbox', { name: /Business equipment/ }))
  expect(screen.getByText('2 covers selected')).toBeVisible()
  expect(screen.getByText('Stock spoilage')).toBeVisible()
  await expectAccessible(container)
  await user.click(button('Continue with 2 covers'))

  await heading('A few more details')
  await type('How many employees do you have?', '2')
  await type('What is your yearly turnover?', '180,000')
  await user.click(screen.getByLabelText('No, none'))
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
  expect(screen.getByText('Up to £1,000,000')).toBeVisible()
  expect(screen.getByText('Up to £15,000')).toBeVisible()
  expect(screen.getByText(/You pay the first £250/)).toBeVisible()
  expect(screen.getByText('Not covered')).toBeVisible()
  await expectAccessible(container)
}, 30_000)

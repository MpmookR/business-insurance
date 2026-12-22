import { act, screen, waitFor } from '@testing-library/react'
import { expect, test, vi } from 'vitest'

import {
  allDone,
  button,
  expectAccessible,
  heading,
  priceHeading,
  renderFlow,
  storage,
} from '@/test/render-flow'
import { willowBakery } from '@/test/willow-bakery'

import { answersKey } from './model/quote'
import type { Draft } from './model/steps'
import { SimulatedPurchaseService } from './services/purchase-service'

const answers = { ...willowBakery, employees: '4' }

const quoted: Draft = {
  ...allDone,
  answers,
  quote: {
    status: 'ready',
    answersKey: answersKey(answers),
    monthlyPrice: 82,
  },
}

const accepted: Draft = {
  ...quoted,
  acceptance: { id: 'purchase-1', isCurrent: true },
}

async function renderPayment(service = new SimulatedPurchaseService(20)) {
  const view = renderFlow(accepted, service)
  await view.user.click(button('Continue to payment'))
  await heading('Pay your first £82')
  return view
}

test('the quote cannot be accepted without confirming the details', async () => {
  const { user, container } = renderFlow(quoted)
  await user.click(button('See my quote'))
  await user.click(
    screen.getAllByRole('button', { name: /Continue at £82/ })[0],
  )
  await heading('Review and accept your quote')
  await user.click(button('Accept and go to payment'))
  expect(screen.getByText(/Confirm your answers are right/)).toBeVisible()
  expect(screen.getByText(/Accept the quote to continue/)).toBeVisible()
  expect(screen.getByLabelText(/We have 4 employees/)).toHaveFocus()
  expect(
    screen.getByLabelText(
      /including what’s covered, what isn’t covered and the payment schedule/,
    ),
  ).not.toBeChecked()
  expect(storage.load()?.acceptance).toBeNull()
  await expectAccessible(container)
})

test('any edit after accepting asks the customer to accept again', async () => {
  const { user } = await renderPayment()
  act(() => {
    window.location.hash = '#quote'
  })
  await heading('Your quote for Willow Bakery')
  await user.click(button('Edit contact'))
  const name = screen.getByLabelText('First name')
  await user.clear(name)
  await user.type(name, 'Sam')
  await user.click(button('Save changes'))
  expect(screen.getByText('£82')).toBeVisible()

  await user.click(
    screen.getAllByRole('button', { name: /Continue at £82/ })[0],
  )
  await heading('Review and accept your quote')
  expect(screen.getByText(/please accept again/)).toBeVisible()
  expect(screen.getByLabelText(/I accept this quote/)).not.toBeChecked()
})

test('a price change after accepting blocks payment', async () => {
  const { user } = renderFlow({
    ...accepted,
    answers: { ...answers, employees: '2' },
  })
  await user.click(button('Continue application'))
  await priceHeading('Your price')
  expect(screen.getByText('£65')).toBeVisible()
  act(() => {
    window.location.hash = '#pay'
  })
  await waitFor(() => expect(window.location.hash).toBe('#quote'))
})

test('the payment page sums up what is being bought, and it can be closed', async () => {
  const { user, container } = await renderPayment()
  const summary = button(/Willow Bakery’s cover/)
  expect(summary).toHaveAttribute('aria-expanded', 'true')
  expect(summary).toHaveTextContent('£82 a month')
  expect(screen.getByText('Up to £1,000,000')).toBeVisible()
  expect(screen.getByText('£984')).toBeVisible()
  await expectAccessible(container)

  await user.click(summary)
  expect(summary).toHaveAttribute('aria-expanded', 'false')
  await waitFor(() =>
    expect(screen.queryByText('Up to £1,000,000')).not.toBeInTheDocument(),
  )
  expect(button('Pay £82')).toBeVisible()
})

test('payment problems are explained beside each field', async () => {
  const { user, container } = await renderPayment()
  await user.clear(screen.getByLabelText('Name on card'))
  await user.click(button('Pay £82'))
  // The first problem on the page gets focus.
  expect(screen.getByLabelText('Card number')).toHaveFocus()
  expect(screen.getByLabelText('Name on card')).toBeInvalid()
  expect(storage.load()?.payment.status).toBe('idle')
  await expectAccessible(container)
})

test('a declined card keeps the quote and details, and a retry buys once', async () => {
  // Long enough to click again before the payment finishes.
  const service = new SimulatedPurchaseService(400)
  const purchase = vi.spyOn(service, 'purchase')
  const { user, container } = await renderPayment(service)

  await user.click(screen.getByLabelText(/Test card: card is declined/))
  await user.click(button('Pay £82'))
  const alert = await screen.findByRole('alert')
  await waitFor(() => expect(alert).toHaveFocus())
  expect(alert).toHaveTextContent(/You haven’t been charged/)
  expect(screen.getByLabelText(/Test card: card is declined/)).toBeChecked()
  expect(storage.load()?.acceptance?.isCurrent).toBe(true)
  await expectAccessible(container)

  await user.click(screen.getByLabelText(/Test card: payment works/))
  await user.dblClick(button('Pay £82'))
  await user.click(button('Paying £82'))
  await heading('Willow Bakery is covered')
  expect(purchase).toHaveBeenCalledTimes(2)
  await waitFor(() =>
    expect(storage.load()?.policy?.reference).toBe('DEMO-WB-001'),
  )
})

test('card details are never saved', async () => {
  const { user } = await renderPayment()
  await user.click(screen.getByLabelText(/Test card: payment works/))
  await user.click(button('Pay £82'))
  await heading('Willow Bakery is covered')
  const saved = JSON.stringify({ ...localStorage })
  expect(saved).not.toContain('4242 4242')
  expect(saved).not.toContain('12/30')
})

test('closing the page during payment charges nothing and can be retried', async () => {
  const { user } = renderFlow({
    ...accepted,
    payment: { status: 'processing' },
  })
  await user.click(button('Continue to payment'))
  expect(screen.getByRole('alert')).toHaveTextContent(/The page closed/)
  expect(button('Pay £82')).toBeEnabled()
})

test('a bought policy reopens on its confirmation and cannot be changed', async () => {
  renderFlow({
    ...accepted,
    policy: {
      reference: 'DEMO-WB-001',
      paidOn: '2026-12-07',
      amountPaid: 82,
      cardEnding: '4242',
    },
  })
  await heading('Willow Bakery is covered')
  act(() => {
    window.location.hash = '#quote'
  })
  await waitFor(() => expect(window.location.hash).toBe('#confirmation'))
  await heading('Willow Bakery is covered')
})

test('card details take shape as they are typed', async () => {
  const { user, container } = await renderPayment()
  await user.type(screen.getByLabelText('Card number'), '4242424242424242')
  await user.type(screen.getByLabelText('Expiry date'), '1230')
  await user.type(screen.getByLabelText('Security code'), '1234')
  expect(screen.getByLabelText('Card number')).toHaveValue(
    '4242 4242 4242 4242',
  )
  expect(screen.getByLabelText('Expiry date')).toHaveValue('12/30')
  expect(screen.getByLabelText('Expiry date')).toHaveAccessibleDescription(
    'MM/YY, such as 12/30',
  )
  expect(screen.getByLabelText('Security code')).toHaveValue('123')
  expect(screen.getByRole('group', { name: 'Pay with' })).toBeVisible()
  await expectAccessible(container)
})

test('choosing a test card hides the card fields and pays without them', async () => {
  const { user, container } = await renderPayment()
  expect(screen.getByLabelText('Card')).toBeChecked()
  expect(button('Pay £82')).toHaveAttribute('aria-disabled', 'true')
  await user.click(screen.getByLabelText(/Test card: payment works/))
  await waitFor(() =>
    expect(screen.queryByLabelText('Card number')).not.toBeInTheDocument(),
  )
  expect(button('Pay £82')).toHaveAttribute('aria-disabled', 'false')
  await expectAccessible(container)
  await user.click(button('Pay £82'))
  await heading('Willow Bakery is covered')
})

import { screen, waitFor } from '@testing-library/react'
import { afterEach, expect, test, vi } from 'vitest'

import { allDone, button, heading, renderFlow } from '@/test/render-flow'

afterEach(() => vi.restoreAllMocks())

test('choosing a shop brings the own-or-lease question into view', async () => {
  const { user } = renderFlow({
    ...allDone,
    answers: { ...allDone.answers, premises: 'home', shopTenure: '' },
    completed: ['activity'],
  })
  await user.click(button('Continue application'))
  await heading('Tell us about your business')
  expect(
    screen.queryByText('Do you own or lease your shop?'),
  ).not.toBeInTheDocument()

  // jsdom has no layout, so the new question is placed below the screen.
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue(
    DOMRect.fromRect({ y: innerHeight, height: 100 }),
  )
  const scrollBy = vi.spyOn(window, 'scrollBy').mockImplementation(() => {})
  await user.click(screen.getByLabelText('A shop'))

  expect(
    await screen.findByText('Do you own or lease your shop?'),
  ).toBeVisible()
  await waitFor(() => expect(scrollBy).toHaveBeenCalled())
})

test('choosing equipment cover brings the amount question into view', async () => {
  const { user } = renderFlow({
    ...allDone,
    answers: { ...allDone.answers, equipment: false },
    completed: ['activity', 'business', 'contact'],
  })
  await user.click(button('Continue application'))
  await heading('What would you like to protect?')
  expect(
    screen.queryByLabelText('How much equipment cover do you need?'),
  ).not.toBeInTheDocument()

  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue(
    DOMRect.fromRect({ y: innerHeight, height: 100 }),
  )
  const scrollBy = vi.spyOn(window, 'scrollBy').mockImplementation(() => {})
  await user.click(screen.getByRole('checkbox', { name: /Your equipment/ }))

  expect(
    await screen.findByLabelText('How much equipment cover do you need?'),
  ).toBeVisible()
  await waitFor(() => expect(scrollBy).toHaveBeenCalled())
})

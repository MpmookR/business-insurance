import { screen, waitFor } from '@testing-library/react'
import { afterEach, expect, test, vi } from 'vitest'

import { allDone, button, heading, renderFlow } from '@/test/render-flow'

afterEach(() => {
  // jsdom has no scrolling, so the stub is removed again.
  delete (Element.prototype as Partial<Element>).scrollIntoView
})

test('choosing a shop brings the own-or-lease question into view', async () => {
  const scroll = vi.fn()
  Element.prototype.scrollIntoView = scroll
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

  await user.click(screen.getByLabelText('A shop'))

  expect(
    await screen.findByText('Do you own or lease your shop?'),
  ).toBeVisible()
  await waitFor(() => expect(scroll).toHaveBeenCalled())
  expect(scroll.mock.contexts[0]).toContainElement(screen.getByLabelText('Own'))
})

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

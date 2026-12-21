import { screen, waitFor } from '@testing-library/react'
import { expect, test } from 'vitest'

import {
  button,
  expectAccessible,
  heading,
  renderFlow,
  renderQuote,
} from '@/test/render-flow'

test('the demo guide explains the replay, then starts the quote', async () => {
  const { user } = renderFlow()
  await heading('What does your business do?')

  await user.click(button('How to try this demo'))
  const guide = screen.getByRole('dialog', { name: 'How to try this demo' })
  expect(guide).toHaveTextContent('4242 4242 4242 4242')
  expect(guide).toHaveTextContent('4000 0000 0000 0002')
  expect(guide).toHaveTextContent('Change the employees from 2 to 4')
  await expectAccessible(document.body)

  await user.click(button('Start the quote'))
  await waitFor(() =>
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument(),
  )
  expect(
    screen.getByRole('heading', { name: 'What does your business do?' }),
  ).toBeVisible()
})

test('someone partway through goes back to where they were', async () => {
  const { user } = await renderQuote()
  await user.click(button('How to try this demo'))
  await user.click(button('Back to your quote'))
  await waitFor(() =>
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument(),
  )
  expect(screen.getByRole('heading', { name: 'Your price' })).toBeVisible()
})

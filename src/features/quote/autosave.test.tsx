import { screen } from '@testing-library/react'
import { afterEach, expect, test, vi } from 'vitest'

import {
  allDone,
  button,
  expectAccessible,
  heading,
  renderFlow,
  storage,
} from '@/test/render-flow'

afterEach(() => vi.restoreAllMocks())

async function renderContact() {
  const view = renderFlow({ ...allDone, completed: ['activity', 'business'] })
  await view.user.click(button('Continue application'))
  await heading('Who should we contact?')
  return view
}

test('says nothing after the first question, and saves every letter', async () => {
  const { user, container } = await renderContact()
  // Only the first question says answers save, so later screens stay calm.
  expect(screen.queryByRole('status')).not.toBeInTheDocument()

  await user.type(screen.getByLabelText('Last name'), 'a')
  expect(screen.queryByRole('status')).not.toBeInTheDocument()
  expect(screen.queryByText('Saving…')).not.toBeInTheDocument()
  expect(storage.load()?.answers.lastName).toBe('Morgana')
  await expectAccessible(container)
})

test('never claims to have saved when the browser refuses', async () => {
  const { user } = await renderContact()
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
    throw new Error('Storage is full')
  })
  await user.type(screen.getByLabelText('Last name'), 'a')
  await vi.waitFor(
    () => expect(screen.getByRole('status')).toHaveTextContent('Couldn’t save'),
    2000,
  )
})

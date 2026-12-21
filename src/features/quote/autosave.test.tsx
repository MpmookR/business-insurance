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

test('shows saving while typing, then saved after a pause', async () => {
  const { user, container } = await renderContact()
  expect(screen.getByRole('status')).toHaveTextContent('Saved')

  await user.type(screen.getByLabelText('Full name'), 'a')
  expect(screen.getByText('Saving…')).toBeVisible()
  expect(screen.getByRole('status')).toBeEmptyDOMElement()
  expect(storage.load()?.answers.contactName).toBe('Alex Morgana')
  await expectAccessible(container)

  await vi.waitFor(
    () => expect(screen.getByRole('status')).toHaveTextContent('Saved'),
    2000,
  )
  expect(screen.queryByText('Saving…')).not.toBeInTheDocument()
})

test('never claims to have saved when the browser refuses', async () => {
  const { user } = await renderContact()
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
    throw new Error('Storage is full')
  })
  await user.type(screen.getByLabelText('Full name'), 'a')
  await vi.waitFor(
    () => expect(screen.getByRole('status')).toHaveTextContent('Couldn’t save'),
    2000,
  )
})

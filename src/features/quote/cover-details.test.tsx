import { screen, within } from '@testing-library/react'
import { expect, test } from 'vitest'

import {
  allDone,
  button,
  expectAccessible,
  heading,
  renderFlow,
} from '@/test/render-flow'
import { sampleAnswers } from '@/test/sample-business'

async function renderCover() {
  const view = renderFlow({
    ...allDone,
    answers: { ...sampleAnswers, liability: false },
    completed: ['activity', 'business', 'contact'],
  })
  await view.user.click(button('Continue application'))
  await heading('What would you like to protect?')
  return view
}

test('explains a cover without selecting it, then returns to the card', async () => {
  const { user } = await renderCover()
  const info = button(/what’s not.*public liability insurance/)
  await user.click(info)

  const dialog = screen.getByRole('dialog', {
    name: 'Public liability insurance',
  })
  expect(within(dialog).getByText('£1,000,000')).toBeVisible()
  expect(
    within(dialog).getByText('Injuries to your own employees'),
  ).toBeVisible()
  await expectAccessible(dialog)

  await user.click(button('Got it, back to my cover'))
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  expect(info).toHaveFocus()
  expect(
    screen.getByRole('checkbox', { name: /Public liability/ }),
  ).not.toBeChecked()
})

test('shows the chosen equipment amount and closes with Escape', async () => {
  const { user } = await renderCover()
  const info = button(/what’s not.*business equipment insurance/)
  info.focus()
  await user.keyboard('{Enter}')
  const dialog = screen.getByRole('dialog', {
    name: 'Business equipment insurance',
  })
  expect(within(dialog).getByText('£15,000')).toBeVisible()
  expect(within(dialog).getByText('The first £250 of each claim')).toBeVisible()
  await user.keyboard('{Escape}')
  expect(info).toHaveFocus()
})

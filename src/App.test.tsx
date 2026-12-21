import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { axe } from 'vitest-axe'

import App from '@/App'

test('renders with no axe violations', async () => {
  const { container } = render(<App />)

  expect(screen.getByRole('heading', { level: 1 })).toBeVisible()
  expect(screen.getByRole('button', { name: 'Start a quote' })).toBeVisible()
  expect(await axe(container)).toHaveNoViolations()
})

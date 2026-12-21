import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'

import App from '@/App'

test('a new visitor starts on the first question', () => {
  render(<App />)

  expect(
    screen.getByRole('heading', { name: 'What kind of business do you run?' }),
  ).toBeVisible()
  expect(screen.queryByText('Saved automatically')).not.toBeInTheDocument()
})

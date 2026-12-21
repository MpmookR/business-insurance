import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'

import App from '@/App'

test('a new visitor starts on the first question', () => {
  render(<App />)

  expect(
    screen.getByRole('heading', { name: 'What does your business do?' }),
  ).toBeVisible()
  expect(screen.getByRole('status')).toHaveTextContent('Answers save as you go')
})

import { afterEach, expect, test, vi } from 'vitest'

import { followIntoView } from './follow-into-view'

afterEach(() => vi.restoreAllMocks())

const elementEndingAt = (bottom: number) =>
  ({ getBoundingClientRect: () => ({ bottom }) }) as HTMLElement

test('scrolls just enough to show the bottom edge and the margin', async () => {
  const scrollBy = vi.spyOn(window, 'scrollBy').mockImplementation(() => {})
  followIntoView(elementEndingAt(innerHeight + 100), {
    duration: 0,
    margin: 24,
  })
  await new Promise(requestAnimationFrame)
  expect(scrollBy).toHaveBeenCalledWith(0, 124)
})

test('stays still when the element is already on screen', async () => {
  const scrollBy = vi.spyOn(window, 'scrollBy').mockImplementation(() => {})
  followIntoView(elementEndingAt(100), { duration: 0, margin: 24 })
  await new Promise(requestAnimationFrame)
  expect(scrollBy).not.toHaveBeenCalled()
})

/**
 * Scrolls along with an element while it grows, so its bottom edge stays on
 * screen. The scroll moves with the element's own animation, so it starts at
 * once and never jumps.
 */
export function followIntoView(
  element: HTMLElement,
  { duration, margin }: { duration: number; margin: number },
) {
  const start = performance.now()
  const step = () => {
    const overflow =
      element.getBoundingClientRect().bottom + margin - innerHeight
    if (overflow > 0) window.scrollBy(0, overflow)
    if (performance.now() - start < duration) requestAnimationFrame(step)
  }
  requestAnimationFrame(step)
}

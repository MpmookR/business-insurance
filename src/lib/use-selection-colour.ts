import { useEffect } from 'react'

/** Marks the page while text is selected, so CSS can fade blue to red. */
export function useSelectionColour() {
  useEffect(() => {
    const root = document.documentElement
    const update = () => {
      const selected = !(document.getSelection()?.isCollapsed ?? true)
      root.toggleAttribute('data-selecting', selected)
    }
    document.addEventListener('selectionchange', update)
    return () => {
      document.removeEventListener('selectionchange', update)
      root.removeAttribute('data-selecting')
    }
  }, [])
}

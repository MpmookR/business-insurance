import { useEffect, useRef } from 'react'

import { canVisit, type View, viewTitles } from '../model/steps'
import type { QuoteState } from './quote-reducer'

const viewFromHash = () => {
  const name = window.location.hash.slice(1)
  return name in viewTitles ? (name as View) : null
}

/** Makes the browser's Back and Forward buttons move between screens. */
export function useViewHistory(
  state: QuoteState,
  openView: (view: View) => void,
) {
  const previousView = useRef<QuoteState['view'] | null>(null)

  useEffect(() => {
    const url = `#${state.view}`
    const isEntry = previousView.current === null
    if (isEntry || previousView.current === 'resume') {
      window.history.replaceState(null, '', url)
    } else if (window.location.hash !== url) {
      window.history.pushState(null, '', url)
    }
    previousView.current = state.view
  }, [state.view])

  useEffect(() => {
    const followBrowser = () => {
      const view = viewFromHash()
      if (view && state.view !== 'resume' && canVisit(state, view)) {
        openView(view)
      } else {
        window.history.replaceState(null, '', `#${state.view}`)
      }
    }
    window.addEventListener('popstate', followBrowser)
    return () => window.removeEventListener('popstate', followBrowser)
  }, [state, openView])
}

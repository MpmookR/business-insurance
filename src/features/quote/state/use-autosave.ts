import { useEffect, useState } from 'react'

import { type Draft, hasProgress } from '../model/steps'
import type { DraftStorage } from '../services/draft-storage'

export type SaveStatus = 'empty' | 'saving' | 'saved' | 'failed'

/** How long typing has to pause before the answers count as settled. */
const SETTLE_MS = 800

/**
 * Saves every change straight away, so closing the page loses nothing.
 * The status waits for a pause, so it doesn't flicker with each letter.
 */
export function useAutosave(draft: Draft, storage: DraftStorage): SaveStatus {
  const [settled, setSettled] = useState({
    answers: draft.answers,
    isSaved: true,
  })

  useEffect(() => {
    if (!hasProgress(draft)) {
      storage.clear()
      return
    }
    const isSaved = storage.save(draft)
    const timer = setTimeout(
      () => setSettled({ answers: draft.answers, isSaved }),
      SETTLE_MS,
    )
    return () => clearTimeout(timer)
  }, [draft, storage])

  if (!hasProgress(draft)) return 'empty'
  if (settled.answers !== draft.answers) return 'saving'
  return settled.isSaved ? 'saved' : 'failed'
}

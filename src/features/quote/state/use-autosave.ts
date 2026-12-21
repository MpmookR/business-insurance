import { useEffect, useState } from 'react'

import { type Draft, hasProgress } from '../model/steps'
import type { DraftStorage } from '../services/draft-storage'

export type SaveStatus = 'empty' | 'saved' | 'failed'

/**
 * Saves every change straight away, so closing the page loses nothing.
 * Saving is instant, so the status only changes when it starts or fails.
 */
export function useAutosave(draft: Draft, storage: DraftStorage): SaveStatus {
  const [isSaved, setIsSaved] = useState(true)

  useEffect(() => {
    if (!hasProgress(draft)) {
      storage.clear()
      return
    }
    const isSaved = storage.save(draft)
    // Reported after the render, as the browser storage is outside React.
    const report = setTimeout(() => setIsSaved(isSaved))
    return () => clearTimeout(report)
  }, [draft, storage])

  if (!hasProgress(draft)) return 'empty'
  return isSaved ? 'saved' : 'failed'
}

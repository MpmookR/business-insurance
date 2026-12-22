import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'

interface CollapseProps {
  isOpen: boolean
  children: ReactNode
  /** Runs as it starts opening, not when it starts open. */
  onOpening?: () => void
}

export const OPEN_SECONDS = 0.4

const closed = { height: 0, opacity: 0, overflow: 'hidden' }
// Focus rings need the overflow back once it's open.
const open = {
  height: 'auto',
  opacity: 1,
  transitionEnd: { overflow: 'visible' },
}

/** Glides open and closed. Closed content leaves the page completely. */
export function Collapse({ isOpen, children, onOpening }: CollapseProps) {
  const isInstant = useReducedMotion()
  return (
    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          initial={closed}
          animate={open}
          exit={closed}
          onAnimationStart={(target) => {
            if (target === open) onOpening?.()
          }}
          transition={
            isInstant
              ? { duration: 0 }
              : { duration: OPEN_SECONDS, ease: [0.4, 0, 0.2, 1] }
          }
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  )
}

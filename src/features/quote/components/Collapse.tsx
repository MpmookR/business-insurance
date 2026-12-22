import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'

interface CollapseProps {
  isOpen: boolean
  children: ReactNode
  /** Runs once it has finished opening, not when it starts open. */
  onOpened?: () => void
}

const closed = { height: 0, opacity: 0, overflow: 'hidden' }
// Focus rings need the overflow back once it's open.
const open = {
  height: 'auto',
  opacity: 1,
  transitionEnd: { overflow: 'visible' },
}

/** Glides open and closed. Closed content leaves the page completely. */
export function Collapse({ isOpen, children, onOpened }: CollapseProps) {
  const isInstant = useReducedMotion()
  return (
    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          initial={closed}
          animate={open}
          exit={closed}
          onAnimationComplete={(finished) => {
            if (finished === open) onOpened?.()
          }}
          transition={
            isInstant
              ? { duration: 0 }
              : { duration: 0.4, ease: [0.4, 0, 0.2, 1] }
          }
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  )
}

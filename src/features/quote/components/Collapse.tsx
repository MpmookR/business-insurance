import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'

interface CollapseProps {
  isOpen: boolean
  children: ReactNode
}

const closed = { height: 0, opacity: 0, overflow: 'hidden' }

/** Glides open and closed. Closed content leaves the page completely. */
export function Collapse({ isOpen, children }: CollapseProps) {
  const isInstant = useReducedMotion()
  return (
    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          initial={closed}
          // Focus rings need the overflow back once it's open.
          animate={{
            height: 'auto',
            opacity: 1,
            transitionEnd: { overflow: 'visible' },
          }}
          exit={closed}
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

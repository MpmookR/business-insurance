import { type ReactNode, useRef } from 'react'

import { followIntoView } from '@/lib/follow-into-view'

import { Collapse, OPEN_SECONDS } from './Collapse'

interface RevealQuestionProps {
  isOpen: boolean
  className?: string
  children: ReactNode
}

/**
 * A follow-up question that opens below the one it depends on. On a small
 * screen the page moves with it as it opens, so it never appears out of sight.
 */
export function RevealQuestion({
  isOpen,
  className,
  children,
}: RevealQuestionProps) {
  const question = useRef<HTMLDivElement>(null)
  const showQuestion = () => {
    if (question.current) {
      followIntoView(question.current, {
        duration: OPEN_SECONDS * 1000,
        margin: 24,
      })
    }
  }
  return (
    <Collapse isOpen={isOpen} onOpening={showQuestion}>
      <div ref={question} className={className}>
        {children}
      </div>
    </Collapse>
  )
}

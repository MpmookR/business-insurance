import { ArrowRightIcon } from 'lucide-react'
import { useState } from 'react'

import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
} from '@/components/ui/dialog'

import { ScreenHeading } from '../components/ScreenHeading'
import { ProgressBar } from '../components/StepList'
import { isAccepted, resumeView, views, viewTitles } from '../model/steps'
import { useQuote } from '../state/quote-context'

export function ResumeScreen() {
  const { state, openView, restart } = useQuote()
  const [isConfirming, setIsConfirming] = useState(false)

  const firstName = state.answers.contactName.trim().split(/\s+/)[0]
  const businessName = state.answers.businessName.trim()
  const next = resumeView(state)
  const hasPrice = state.quote.status === 'ready'
  const buttonLabel = isAccepted(state)
    ? 'Continue to payment'
    : hasPrice
      ? 'See my quote'
      : 'Continue application'
  const position = views.indexOf(next) + 1

  return (
    <section className="mx-auto grid w-full max-w-2xl gap-6 rounded-xl border bg-white p-6 shadow-hard sm:p-10">
      <div className="grid gap-3">
        <ScreenHeading autoFocus={false}>
          {firstName ? `Welcome back, ${firstName}` : 'Welcome back'}
        </ScreenHeading>
        <p className="text-lg text-muted-foreground">
          Your {businessName} {hasPrice ? 'quote' : 'application'} is saved.
        </p>
      </div>
      <div className="grid gap-2">
        <p className="flex flex-wrap justify-between gap-x-4">
          <span>Next: {viewTitles[next]}</span>
          <span>
            Step {position} of {views.length}
          </span>
        </p>
        <ProgressBar value={position / views.length} />
      </div>
      <div className="grid gap-3">
        <Button size="lg" className="text-base" onClick={() => openView(next)}>
          {buttonLabel}
          <ArrowRightIcon aria-hidden />
        </Button>
        <Button
          size="lg"
          variant="ghost"
          className="text-base"
          onClick={() => setIsConfirming(true)}
        >
          Start a new application
        </Button>
      </div>
      <Dialog open={isConfirming} onOpenChange={setIsConfirming}>
        <DialogContent
          className="text-base sm:max-w-md"
          showCloseButton={false}
        >
          <DialogTitle className="font-serif text-2xl">
            Start again from the beginning?
          </DialogTitle>
          <DialogDescription className="text-base">
            This deletes your saved answers. You can’t get them back.
          </DialogDescription>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsConfirming(false)}>
              Keep my answers
            </Button>
            <Button onClick={restart}>Delete and start again</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  )
}

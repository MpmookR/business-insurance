import { ArrowRightIcon, CircleHelpIcon, XIcon } from 'lucide-react'
import type { ReactNode } from 'react'

import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'

import { activityLabel, BAKERY_ID } from '../model/activities'
import { testCards } from '../model/purchase'
import { hasProgress } from '../model/steps'
import { useQuote } from '../state/quote-context'

const answersToUse = [
  { label: 'Type of business', value: activityLabel(BAKERY_ID) },
  {
    label: 'Business',
    value:
      'Willow Bakery, 24 Willow Lane, Bristol, BS1 4QA. A shop you lease, trading since 2023',
  },
  { label: 'Contact', value: 'Alex Morgan, alex@willowbakery.example' },
  {
    label: 'Cover',
    value: 'Both covers, £15,000 of equipment cover, starting 7 December 2026',
  },
  {
    label: 'A few more details',
    value: '2 employees, £180,000 turnover, no previous claims',
  },
]

/**
 * Replay instructions for reviewers. Opens over the journey, so the link
 * still starts on the first question and nobody loses their place.
 */
export function DemoGuide() {
  const { state } = useQuote()
  const closeLabel = hasProgress(state)
    ? 'Back to your quote'
    : 'Start the quote'

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant="ghost"
          // Wraps rather than overflowing when text is enlarged.
          className="-mx-2 h-auto min-h-11 gap-2 px-2 text-sm font-normal whitespace-normal text-muted-foreground hover:text-foreground"
        >
          <CircleHelpIcon aria-hidden className="size-4" />
          <span className="underline underline-offset-4">Demo guide</span>
        </Button>
      </DialogTrigger>
      <DialogContent
        showCloseButton={false}
        className="flex max-h-dvh flex-col overflow-hidden border bg-background p-0 text-base max-sm:h-dvh max-sm:max-w-none max-sm:rounded-none max-sm:border-0 sm:max-h-[90dvh] sm:max-w-2xl"
      >
        <div className="scrollbar-muted overflow-y-auto">
          <div className="sticky top-0 z-10 flex items-center justify-between gap-4 bg-background py-2 pr-3 pl-6 sm:pl-8">
            <p className="text-muted-foreground">Demo guide</p>
            <DialogClose asChild>
              <Button type="button" variant="ghost" size="icon">
                <XIcon aria-hidden className="size-6" />
                <span className="sr-only">Close</span>
              </Button>
            </DialogClose>
          </div>
          <div className="grid gap-8 px-6 pb-8 sm:px-8">
            <div className="grid gap-3">
              <DialogTitle className="font-serif text-3xl leading-tight font-semibold">
                How to try this demo
              </DialogTitle>
              <DialogDescription className="text-lg">
                Get Willow Bakery covered, from the first question to a bought
                policy. Nothing here is real: no money is taken and no policy is
                issued. Today is fixed at 7 December 2026.
              </DialogDescription>
            </div>

            <GuideSection title="1. Answer as Willow Bakery">
              <dl className="grid gap-3">
                {answersToUse.map(({ label, value }) => (
                  <div
                    key={label}
                    className="grid gap-x-6 sm:grid-cols-[11rem_1fr]"
                  >
                    <dt className="text-muted-foreground">{label}</dt>
                    <dd className="font-medium">{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="text-muted-foreground">
                Other answers work too. Only these get a price online, and the
                page explains why when they don’t.
              </p>
            </GuideSection>

            <GuideSection title="2. Correct the employees">
              <ol className="grid list-decimal gap-2 pl-6">
                <li>On the quote page, press “Get my price”: £65 a month.</li>
                <li>
                  Change the employees from 2 to 4 and save. The price updates
                  to £82 a month, and the cover stays the same.
                </li>
                <li>Accept the new price, then pay with a test card.</li>
              </ol>
            </GuideSection>

            <GuideSection title="3. Pay with a test card">
              <ul className="grid gap-3">
                {testCards.map((card) => (
                  <li key={card.number} className="grid">
                    <span className="font-medium">{card.label}</span>
                    <span className="text-muted-foreground tabular-nums">
                      {card.number}
                    </span>
                  </li>
                ))}
              </ul>
              <p>
                On the Pay page, choose a test card under “Pay with”, then pay.
                You can also choose Card and type a test number, with any future
                expiry date and any 3 digits.
              </p>
            </GuideSection>

            <GuideSection title="4. See what happens when things go wrong">
              <ul className="grid list-disc gap-2 pl-6">
                <li>
                  Open “Demo controls” at the bottom of any page for
                  step-by-step guides to a failed price update and a failed
                  payment.
                </li>
                <li>
                  Refresh or close the page while paying. Nothing is charged,
                  and the quote is kept.
                </li>
                <li>
                  Answers save as you go, so you can close the tab and come back
                  later in the same browser.
                </li>
              </ul>
            </GuideSection>

            <GuideSection title="5. Start over">
              <p>
                In “Demo controls”, open “Start over” and press “Clear
                everything”. You’ll go back to the first question.
              </p>
            </GuideSection>

            <DialogClose asChild>
              <Button type="button" size="lg" className="text-base">
                {closeLabel}
                <ArrowRightIcon aria-hidden />
              </Button>
            </DialogClose>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

function GuideSection({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <section className="grid gap-3 border-t pt-6">
      <h3 className="text-xl font-semibold">{title}</h3>
      {children}
    </section>
  )
}

import { ArrowRightIcon } from 'lucide-react'

import { Button } from '@/components/ui/button'

import { ScreenHeading } from '../components/ScreenHeading'
import { summarise } from '../model/summary'
import { useQuote } from '../state/quote-context'

export function ReviewScreen() {
  const { state, openView, requestQuote } = useQuote()

  return (
    <div className="grid gap-8">
      <div className="grid gap-3">
        <ScreenHeading>Check your answers</ScreenHeading>
        <p className="text-lg text-muted-foreground">
          Your price is based on these, so make sure they’re right.
        </p>
      </div>
      <div className="rounded-xl border bg-white px-6">
        {summarise(state.answers).map(({ step, title, rows }) => (
          <section
            key={step}
            aria-labelledby={`${step}-title`}
            className="grid gap-3 border-b py-6 last:border-b-0"
          >
            <div className="flex items-center justify-between gap-4">
              <h2
                id={`${step}-title`}
                className="font-serif text-2xl font-semibold"
              >
                {title}
              </h2>
              <Button
                variant="outline"
                className="text-base"
                onClick={() => openView(step)}
              >
                Edit <span className="sr-only">{title.toLowerCase()}</span>
              </Button>
            </div>
            <dl className="grid gap-3">
              {rows.map(({ label, value }) => (
                <div
                  key={label}
                  className="grid gap-x-6 sm:grid-cols-[14rem_1fr]"
                >
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd className="font-medium break-words">{value}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>
      <Button
        size="lg"
        className="text-base sm:justify-self-end"
        onClick={requestQuote}
      >
        Get my price
        <ArrowRightIcon aria-hidden />
      </Button>
    </div>
  )
}

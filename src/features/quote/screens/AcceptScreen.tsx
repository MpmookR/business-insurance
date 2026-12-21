import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowLeftIcon, ArrowRightIcon } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

import { Button } from '@/components/ui/button'
import { formatPounds } from '@/lib/format'

import { ActionRow } from '../components/ActionRow'
import { Checkbox } from '../components/Checkbox'
import { useIsComplete } from '../components/use-is-complete'
import { CoverPeriod } from '../components/CoverPeriod'
import { CoverSummary } from '../components/CoverSummary'
import { ExclusionNote } from '../components/ExclusionNote'
import { FieldError } from '../components/FieldError'
import { Notice } from '../components/Notice'
import { PaymentPlan } from '../components/PaymentPlan'
import { ScreenHeading } from '../components/ScreenHeading'
import type { Answers } from '../model/answers'
import { paymentPlan } from '../model/purchase'
import { countEmployees } from '../model/quote'
import { useQuote } from '../state/quote-context'

export function AcceptScreen() {
  const { state, acceptQuote, openView } = useQuote()
  const { answers, quote, acceptance } = state
  if (quote.status !== 'ready') return null

  return (
    <div className="grid gap-10">
      <div className="grid gap-3">
        <ScreenHeading>Review and accept your quote</ScreenHeading>
        <p className="text-lg text-muted-foreground">
          Check your cover and payment details before continuing.
        </p>
      </div>
      {acceptance?.isCurrent === false && (
        <Notice title="Your answers changed, so please accept again">
          You accepted an earlier version of this quote. Check the details below
          before you carry on.
        </Notice>
      )}
      <section aria-labelledby="price-title" className="grid gap-4">
        <h2 id="price-title" className="font-serif text-3xl font-semibold">
          What you’ll pay
        </h2>
        <PaymentPlan monthlyPrice={quote.monthlyPrice} />
      </section>
      <section aria-labelledby="cover-title" className="grid gap-4">
        <h2 id="cover-title" className="font-serif text-3xl font-semibold">
          What you’ll get
        </h2>
        <div>
          <p className="text-xl font-semibold">{answers.businessName}</p>
          <CoverPeriod startDate={answers.startDate} />
        </div>
        <CoverSummary answers={answers} />
      </section>
      <ExclusionNote stage="accept" />
      <AcceptanceForm
        answers={answers}
        monthlyPrice={quote.monthlyPrice}
        onAccept={acceptQuote}
        onEdit={() => openView('quote')}
      />
    </div>
  )
}

const agreementSchema = z.object({
  answersAreRight: z
    .boolean()
    .refine(Boolean, 'Confirm your answers are right, or go back to edit them'),
  acceptsQuote: z
    .boolean()
    .refine(Boolean, 'Accept the quote to continue to payment'),
})

interface AcceptanceFormProps {
  answers: Answers
  monthlyPrice: number
  onAccept: () => void
  onEdit: () => void
}

function AcceptanceForm({
  answers,
  monthlyPrice,
  onAccept,
  onEdit,
}: AcceptanceFormProps) {
  const { register, handleSubmit, formState, control } = useForm({
    defaultValues: { answersAreRight: false, acceptsQuote: false },
    resolver: zodResolver(agreementSchema),
  })
  const { answersAreRight, acceptsQuote } = formState.errors
  const isComplete = useIsComplete(control, agreementSchema)
  const price = formatPounds(monthlyPrice)
  const total = formatPounds(paymentPlan(monthlyPrice).total)

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onAccept)}
      className="grid gap-8"
      aria-labelledby="accept-title"
    >
      <div className="grid gap-4">
        <h2 id="accept-title" className="font-serif text-3xl font-semibold">
          Accept your quote
        </h2>
        <div className="grid gap-2">
          <Checkbox
            label={
              <>
                We have{' '}
                <strong>{countEmployees(Number(answers.employees))}</strong>,
                and my other answers are right.
              </>
            }
            aria-invalid={Boolean(answersAreRight)}
            aria-describedby={answersAreRight && 'answers-right-error'}
            {...register('answersAreRight')}
          />
          <FieldError
            id="answers-right-error"
            message={answersAreRight?.message}
          />
          <Checkbox
            label={
              <>
                I accept this quote at <strong>{price} a month</strong>, {total}{' '}
                for the year, including what’s covered, what isn’t covered and
                the payment schedule shown above.
              </>
            }
            aria-invalid={Boolean(acceptsQuote)}
            aria-describedby={acceptsQuote && 'accepts-quote-error'}
            {...register('acceptsQuote')}
          />
          <FieldError
            id="accepts-quote-error"
            message={acceptsQuote?.message}
          />
        </div>
      </div>
      <ActionRow
        secondary={
          <Button
            type="button"
            variant="ghost"
            size="lg"
            className="text-base"
            onClick={onEdit}
          >
            <ArrowLeftIcon aria-hidden />
            Back to edit your answers
          </Button>
        }
      >
        <Button
          type="submit"
          size="lg"
          className="text-base"
          aria-disabled={!isComplete}
        >
          Accept and go to payment
          <ArrowRightIcon aria-hidden />
        </Button>
      </ActionRow>
    </form>
  )
}

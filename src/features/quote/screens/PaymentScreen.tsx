import { zodResolver } from '@hookform/resolvers/zod'
import { LoaderCircleIcon, LockIcon } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { useForm } from 'react-hook-form'

import { Button } from '@/components/ui/button'
import { formatPounds } from '@/lib/format'

import { fullName } from '../model/answers'
import { LabelledInput } from '../components/LabelledInput'
import { Notice } from '../components/Notice'
import { ExclusionNote } from '../components/ExclusionNote'
import { PaymentSummary } from '../components/PaymentSummary'
import { ScreenHeading } from '../components/ScreenHeading'
import { useIsComplete } from '../components/use-is-complete'
import { TestCards } from '../components/TestCards'
import {
  type PaymentDetails,
  paymentDetailsSchema,
  type PaymentFailure,
  type TestCard,
} from '../model/purchase'
import { useQuote } from '../state/quote-context'

export function PaymentScreen() {
  const { state, pay } = useQuote()
  const { answers, quote, payment } = state
  const { register, handleSubmit, setValue, formState, control } =
    useForm<PaymentDetails>({
      // Card details stay in this form. They are never saved.
      defaultValues: {
        cardName: fullName(answers),
        receiptEmail: answers.email,
        cardNumber: '',
        expiry: '',
        securityCode: '',
      },
      resolver: zodResolver(paymentDetailsSchema),
    })

  const isComplete = useIsComplete(control, paymentDetailsSchema)

  if (quote.status !== 'ready') return null

  const price = formatPounds(quote.monthlyPrice)
  const isPaying = payment.status === 'processing'

  const field = (name: keyof PaymentDetails) => ({
    id: name,
    error: formState.errors[name]?.message,
    readOnly: isPaying,
    ...register(name),
  })

  const fillIn = (card: TestCard) => {
    if (isPaying) return
    const options = { shouldValidate: formState.isSubmitted }
    setValue('cardNumber', card.number, options)
    setValue('expiry', '12/30', options)
    setValue('securityCode', '123', options)
  }

  return (
    <div className="grid gap-10">
      <div className="grid gap-3">
        <ScreenHeading>Pay your first {price}</ScreenHeading>
        <p className="text-lg text-muted-foreground">
          Your cover for {answers.businessName} is set up as soon as this goes
          through.
        </p>
      </div>
      {payment.status === 'failed' && (
        <PaymentProblem reason={payment.reason} price={price} />
      )}
      <div className="grid gap-4">
        <PaymentSummary answers={answers} monthlyPrice={quote.monthlyPrice} />
        <ExclusionNote stage="quote" />
      </div>
      <TestCards onUse={fillIn} />
      <form
        noValidate
        aria-label="Payment details"
        aria-busy={isPaying}
        onSubmit={handleSubmit(({ cardNumber }) => pay(cardNumber))}
        className="grid gap-6"
      >
        <LabelledInput
          label="Name on card"
          autoComplete="name"
          {...field('cardName')}
        />
        <LabelledInput
          label="Email for your receipt"
          type="email"
          autoComplete="email"
          {...field('receiptEmail')}
        />
        {/* Autofill is off so a browser can't offer someone's real card. */}
        <LabelledInput
          label="Test card number"
          inputMode="numeric"
          autoComplete="off"
          {...field('cardNumber')}
        />
        <div className="grid gap-6 sm:grid-cols-2">
          <LabelledInput
            label="Expiry date"
            hint="MM/YY, such as 12/30"
            autoComplete="off"
            {...field('expiry')}
          />
          <LabelledInput
            label="Security code"
            hint="3 digits, such as 123"
            inputMode="numeric"
            autoComplete="off"
            {...field('securityCode')}
          />
        </div>
        <div className="grid gap-3">
          {/* Not `disabled`, which would drop keyboard focus mid-payment. */}
          <Button
            type="submit"
            size="lg"
            className="text-base aria-disabled:cursor-progress"
            aria-disabled={isPaying || !isComplete}
            onClick={(event) => isPaying && event.preventDefault()}
          >
            {isPaying ? (
              <LoaderCircleIcon aria-hidden className="animate-spin" />
            ) : (
              <LockIcon aria-hidden />
            )}
            {isPaying ? `Paying ${price}` : `Pay ${price}`}
          </Button>
          <p role="status" className="min-h-6 text-center">
            {isPaying &&
              'Taking your payment and setting up your policy. Please keep this page open.'}
          </p>
        </div>
      </form>
    </div>
  )
}

const problems: Record<PaymentFailure, string> = {
  declined: 'The card was declined. Use a different test card and try again.',
  error: 'Something went wrong on our side. Please try again.',
  interrupted:
    'The page closed before the payment finished. We don’t save card details, so please enter them again.',
}

function PaymentProblem({
  reason,
  price,
}: {
  reason: PaymentFailure
  price: string
}) {
  const element = useRef<HTMLDivElement>(null)
  useEffect(() => element.current?.focus(), [])
  return (
    <div
      ref={element}
      tabIndex={-1}
      role="alert"
      className="scroll-mt-10 rounded-lg outline-none"
    >
      <Notice tone="error" title="Your payment didn’t go through">
        {problems[reason]} You haven’t been charged, and your quote is still{' '}
        {price} a month.
      </Notice>
    </div>
  )
}

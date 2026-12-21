import { motion } from 'motion/react'

import { formatDate, formatPounds, policyEndDate } from '@/lib/format'
import { TODAY } from '@/lib/today'

import { CoverSummary } from '../components/CoverSummary'
import { DetailList } from '../components/DetailList'
import { NotIncluded } from '../components/NotIncluded'
import { ScreenHeading } from '../components/ScreenHeading'
import { paymentPlan } from '../model/purchase'
import { useQuote } from '../state/quote-context'

export function ConfirmationScreen() {
  const { answers, quote, policy } = useQuote().state
  if (!policy || quote.status !== 'ready') return null

  const plan = paymentPlan(quote.monthlyPrice)
  const startDate = formatDate(answers.startDate)
  const hasStarted = answers.startDate <= TODAY

  return (
    <div className="grid gap-10">
      <div className="grid gap-3">
        <ScreenHeading>
          {hasStarted
            ? `${answers.businessName} is covered`
            : `${answers.businessName} is covered from ${startDate}`}
        </ScreenHeading>
        <p className="text-lg text-muted-foreground">
          Your payment went through and your policy is set up. There’s nothing
          else to do.
        </p>
      </div>
      <section
        aria-labelledby="policy-title"
        className="grid gap-6 rounded-xl border bg-lime p-6 shadow-hard sm:p-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 id="policy-title" className="font-serif text-3xl font-semibold">
            Your policy
          </h2>
          <p className="rounded-full border bg-white px-4 py-1 font-semibold">
            {hasStarted ? 'Active demo policy' : 'Demo policy, not started yet'}
          </p>
        </div>
        <DetailList
          className="[&_dt]:text-black"
          details={[
            { label: 'Policy reference', value: policy.reference },
            { label: 'Business', value: answers.businessName },
            {
              label: 'Cover dates',
              value: `${startDate} to ${formatDate(policyEndDate(answers.startDate))}`,
            },
            { label: 'Employees', value: String(Number(answers.employees)) },
            {
              label: 'Price',
              value: `${formatPounds(quote.monthlyPrice)} a month`,
            },
          ]}
        />
      </section>
      <section
        aria-labelledby="receipt-title"
        className="relative grid gap-6 rounded-xl border bg-white p-6 sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <h2 id="receipt-title" className="font-serif text-3xl font-semibold">
            Payment receipt
          </h2>
          <motion.p
            initial={{ opacity: 0, scale: 1.8, rotate: -8 }}
            animate={{ opacity: 1, scale: 1, rotate: -8 }}
            transition={{ delay: 0.4, duration: 0.25, ease: 'easeIn' }}
            className="border-4 border-red px-3 font-display text-3xl text-red uppercase"
          >
            Paid
          </motion.p>
        </div>
        <DetailList
          details={[
            {
              label: 'Paid today',
              value: `${formatPounds(policy.amountPaid)} on ${formatDate(policy.paidOn)}`,
            },
            {
              label: 'Paid with',
              value: `Test card ending ${policy.cardEnding}`,
            },
            {
              label: 'Still to pay',
              value: `${formatPounds(plan.leftToPay)}, in ${plan.paymentsLeft} monthly payments of ${formatPounds(quote.monthlyPrice)}`,
            },
            { label: 'Total for the year', value: formatPounds(plan.total) },
          ]}
        />
      </section>
      <section aria-labelledby="covered-title" className="grid gap-4">
        <h2 id="covered-title" className="font-serif text-3xl font-semibold">
          What you’re covered for
        </h2>
        <CoverSummary answers={answers} />
      </section>
      <NotIncluded title="What isn’t covered" />
    </div>
  )
}

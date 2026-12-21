import { useState } from 'react'

import { ActionRow } from '../components/ActionRow'
import { CoverPeriod } from '../components/CoverPeriod'
import { CoverSummary } from '../components/CoverSummary'
import { DetailList } from '../components/DetailList'
import { EditableSection } from '../components/EditableSection'
import { ExclusionNote } from '../components/ExclusionNote'
import { PricePanel } from '../components/PricePanel'
import { QuoteAction } from '../components/QuoteAction'
import { ScreenHeading } from '../components/ScreenHeading'
import { quoteHelp } from '../model/quote-help'
import type { QuestionStep } from '../model/steps'
import { summarise } from '../model/summary'
import { useQuote } from '../state/quote-context'

export function QuoteScreen() {
  const { state, changeAnswers, requestQuote, openView } = useQuote()
  const { answers, quote, previousPrice } = state
  const [editing, setEditing] = useState<QuestionStep[]>([])

  const editorFor = (step: QuestionStep) => ({
    step,
    answers,
    isEditing: editing.includes(step),
    onEditingChange: (isEditing: boolean) =>
      setEditing((current) =>
        isEditing
          ? [...current, step]
          : current.filter((item) => item !== step),
      ),
    onSave: changeAnswers,
  })

  const action = (
    <QuoteAction
      quote={quote}
      isEditing={editing.length > 0}
      onRequest={requestQuote}
      onContinue={() => openView('accept')}
      help={quoteHelp(answers)}
      onReview={(step) => setEditing([step])}
    />
  )

  return (
    <div className="grid gap-10">
      <ScreenHeading>Your quote for {answers.businessName}</ScreenHeading>
      <PricePanel
        quote={quote}
        answers={answers}
        previousPrice={previousPrice}
        onRequest={requestQuote}
        action={action}
      />
      <EditableSection
        {...editorFor('cover')}
        title="What you’re covered for"
        heading="h2"
      >
        <div className="grid gap-4">
          <CoverPeriod startDate={answers.startDate} />
          <CoverSummary answers={answers} />
        </div>
      </EditableSection>
      <ExclusionNote stage="quote" />
      <section aria-labelledby="answers-title" className="grid gap-4">
        <h2 id="answers-title" className="font-serif text-3xl font-semibold">
          Your details
        </h2>
        <div className="rounded-xl border bg-white px-6">
          {summarise(answers).map(({ step, title, rows }) => (
            <EditableSection
              key={step}
              {...editorFor(step)}
              title={title}
              className="border-b py-6 last:border-b-0"
            >
              <DetailList details={rows} />
            </EditableSection>
          ))}
        </div>
      </section>
      {quote.status === 'ready' || quote.status === 'idle' ? (
        <ActionRow>{action}</ActionRow>
      ) : null}
    </div>
  )
}

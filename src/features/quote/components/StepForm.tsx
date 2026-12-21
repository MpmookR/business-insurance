import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowLeftIcon, ArrowRightIcon } from 'lucide-react'
import { type ReactNode, useEffect } from 'react'
import { FormProvider, type Resolver, useForm } from 'react-hook-form'

import { Button } from '@/components/ui/button'

import { type Answers, stepSchemas } from '../model/answers'
import {
  allQuestionsDone,
  questionSteps,
  type QuestionStep,
} from '../model/steps'
import { useQuote } from '../state/quote-context'
import { ActionRow } from './ActionRow'
import { ScreenHeading } from './ScreenHeading'
import { useIsComplete } from './use-is-complete'

interface StepFormProps {
  step: QuestionStep
  title: string
  intro?: string
  /** Sits at the right of the intro, such as a running count. */
  aside?: ReactNode
  nextLabel?: string
  children: ReactNode
}

export function StepForm({
  step,
  title,
  intro,
  aside,
  nextLabel = 'Next',
  children,
}: StepFormProps) {
  const { state, changeAnswers, completeStep, openView } = useQuote()
  const form = useForm<Answers>({
    defaultValues: state.answers,
    // Each step checks only its own part of the answers.
    resolver: zodResolver(stepSchemas[step]) as unknown as Resolver<Answers>,
  })

  useEffect(
    () =>
      form.subscribe({
        formState: { values: true },
        callback: ({ values }) => changeAnswers({ ...values }),
      }),
    [form, changeAnswers],
  )

  const isComplete = useIsComplete(form.control, stepSchemas[step])
  const position = questionSteps.indexOf(step)
  const isEditing = allQuestionsDone(state)

  return (
    <FormProvider {...form}>
      <form
        noValidate
        onSubmit={form.handleSubmit(() => completeStep(step))}
        className="grid gap-8"
      >
        <div className="grid gap-3">
          <ScreenHeading autoFocus={position > 0 || state.completed.length > 0}>
            {title}
          </ScreenHeading>
          {(intro || aside) && (
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
              {intro && (
                <p className="text-lg text-muted-foreground">{intro}</p>
              )}
              {aside}
            </div>
          )}
        </div>
        {children}
        <ActionRow
          secondary={
            position > 0 &&
            !isEditing && (
              <Button
                variant="ghost"
                size="lg"
                className="text-base"
                onClick={() => openView(questionSteps[position - 1])}
                type="button"
              >
                <ArrowLeftIcon aria-hidden />
                Back
              </Button>
            )
          }
        >
          {/* Looks inactive until it's ready, but still explains what's missing. */}
          <Button
            type="submit"
            size="lg"
            className="text-base"
            aria-disabled={!isComplete}
          >
            {isEditing ? 'Save and return to your quote' : nextLabel}
            <ArrowRightIcon aria-hidden />
          </Button>
        </ActionRow>
      </form>
    </FormProvider>
  )
}

import { zodResolver } from '@hookform/resolvers/zod'
import { type ReactNode, useEffect, useLayoutEffect, useRef } from 'react'
import { FormProvider, type Resolver, useForm } from 'react-hook-form'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

import { type Answers, stepSchemas } from '../model/answers'
import type { QuestionStep } from '../model/steps'
import { ActionRow } from './ActionRow'
import { StepFields } from './StepFields'

interface EditableSectionProps {
  step: QuestionStep
  title: string
  heading?: 'h2' | 'h3'
  answers: Answers
  isEditing: boolean
  onEditingChange: (isEditing: boolean) => void
  onSave: (changes: Partial<Answers>) => void
  className?: string
  /** What the section shows when it isn't being edited. */
  children: ReactNode
}

export function EditableSection({
  step,
  title,
  heading: Heading = 'h3',
  answers,
  isEditing,
  onEditingChange,
  onSave,
  className,
  children,
}: EditableSectionProps) {
  const editButton = useRef<HTMLButtonElement>(null)
  const wasEditing = useRef(false)

  // Runs before ordinary effects, so an updating price can take focus after.
  useLayoutEffect(() => {
    if (wasEditing.current && !isEditing) editButton.current?.focus()
    wasEditing.current = isEditing
  }, [isEditing])

  return (
    <section
      aria-labelledby={`${step}-title`}
      className={cn('grid gap-4', className)}
    >
      <div className="flex min-h-11 items-center justify-between gap-4">
        <Heading
          id={`${step}-title`}
          className={cn(
            'font-serif font-semibold',
            Heading === 'h2' ? 'text-3xl' : 'text-2xl',
          )}
        >
          {title}
        </Heading>
        {!isEditing && (
          <Button
            ref={editButton}
            variant="outline"
            className="text-base"
            onClick={() => onEditingChange(true)}
          >
            Edit <span className="sr-only">{title.toLowerCase()}</span>
          </Button>
        )}
      </div>
      {isEditing ? (
        <SectionEditor
          step={step}
          answers={answers}
          onCancel={() => onEditingChange(false)}
          onSave={(changes) => {
            onEditingChange(false)
            onSave(changes)
          }}
        />
      ) : (
        children
      )}
    </section>
  )
}

interface SectionEditorProps {
  step: QuestionStep
  answers: Answers
  onSave: (changes: Partial<Answers>) => void
  onCancel: () => void
}

/** Keeps its changes to itself until Save, so Cancel has nothing to undo. */
function SectionEditor({
  step,
  answers,
  onSave,
  onCancel,
}: SectionEditorProps) {
  const element = useRef<HTMLFormElement>(null)
  const form = useForm<Answers>({
    defaultValues: answers,
    resolver: zodResolver(stepSchemas[step]) as unknown as Resolver<Answers>,
  })

  useEffect(() => {
    element.current?.querySelector('input')?.focus()
  }, [])

  return (
    <FormProvider {...form}>
      <form
        ref={element}
        noValidate
        // The step's schema returns only that step's answers.
        onSubmit={form.handleSubmit((changes) => onSave(changes))}
        className="grid gap-6"
      >
        <StepFields step={step} />
        <ActionRow
          secondary={
            <Button
              type="button"
              variant="ghost"
              className="text-base"
              onClick={onCancel}
            >
              Cancel
            </Button>
          }
        >
          <Button type="submit" className="text-base">
            Save changes
          </Button>
        </ActionRow>
      </form>
    </FormProvider>
  )
}

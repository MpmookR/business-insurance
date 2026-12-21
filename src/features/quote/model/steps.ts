import { type Answers, emptyAnswers, stepSchemas } from './answers'
import type { Quote } from './quote'

export type QuestionStep = keyof typeof stepSchemas
export type Step = QuestionStep | 'review'
export type View = Step | 'quote'

export interface Draft {
  answers: Answers
  completed: QuestionStep[]
  quote: Quote
}

export const questionSteps: QuestionStep[] = [
  'activity',
  'business',
  'contact',
  'cover',
  'details',
]

export const steps: Step[] = [...questionSteps, 'review']

export const viewTitles: Record<View, string> = {
  activity: 'Type of business',
  business: 'Business details',
  contact: 'Contact',
  cover: 'Choose your cover',
  details: 'A few more details',
  review: 'Check your answers',
  quote: 'Your price',
}

export const stages: { title: string; views: View[] }[] = [
  { title: 'Your business', views: ['activity', 'business', 'contact'] },
  { title: 'Your cover', views: ['cover', 'details'] },
  { title: 'Your quote', views: ['review', 'quote'] },
  { title: 'Buy', views: [] },
]

export const isStepDone = (draft: Draft, step: QuestionStep) =>
  draft.completed.includes(step) &&
  stepSchemas[step].safeParse(draft.answers).success

const nextUnfinishedStep = (draft: Draft): Step =>
  questionSteps.find((step) => !isStepDone(draft, step)) ?? 'review'

export const allQuestionsDone = (draft: Draft) =>
  nextUnfinishedStep(draft) === 'review'

/** Where a returning customer should pick up. */
export const resumeView = (draft: Draft): View =>
  draft.quote.status === 'idle' ? nextUnfinishedStep(draft) : 'quote'

/** Moves one step on, or straight back to the summary when only editing. */
export const viewAfter = (draft: Draft, step: QuestionStep): Step =>
  allQuestionsDone(draft) ? 'review' : steps[steps.indexOf(step) + 1]

export function canVisit(draft: Draft, view: View) {
  if (view === 'quote') return draft.quote.status !== 'idle'
  const reached = steps.indexOf(nextUnfinishedStep(draft))
  return steps.indexOf(view) <= reached
}

export const hasProgress = ({ answers, completed }: Draft) =>
  completed.length > 0 ||
  JSON.stringify(answers) !== JSON.stringify(emptyAnswers)

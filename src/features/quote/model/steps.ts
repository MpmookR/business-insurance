import { type Answers, emptyAnswers, stepSchemas } from './answers'
import type { PreviousPrice, Quote } from './quote'

export type QuestionStep = keyof typeof stepSchemas
export type View = QuestionStep | 'quote'

export interface Draft {
  answers: Answers
  completed: QuestionStep[]
  visited: View[]
  quote: Quote
  previousPrice: PreviousPrice | null
}

export const questionSteps: QuestionStep[] = [
  'activity',
  'business',
  'contact',
  'cover',
  'details',
]

export const views: View[] = [...questionSteps, 'quote']

export const viewTitles: Record<View, string> = {
  activity: 'Type of business',
  business: 'Business details',
  contact: 'Contact',
  cover: 'Choose your cover',
  details: 'A few more details',
  quote: 'Your quote',
}

export interface Stage {
  title: string
  views: View[]
}

export const stages: Stage[] = [
  { title: 'Your business', views: ['activity', 'business', 'contact'] },
  { title: 'Your cover', views: ['cover', 'details'] },
  { title: 'Your quote', views: ['quote'] },
  { title: 'Buy', views: [] },
]

const isStepDone = (draft: Draft, step: QuestionStep) =>
  draft.completed.includes(step) &&
  stepSchemas[step].safeParse(draft.answers).success

/** The next unfinished step, or the quote. Also where to resume. */
export const nextUnfinishedView = (draft: Draft): View =>
  questionSteps.find((step) => !isStepDone(draft, step)) ?? 'quote'

export const allQuestionsDone = (draft: Draft) =>
  nextUnfinishedView(draft) === 'quote'

/** Moves one step on, or straight to the quote when only editing. */
export function viewAfter(draft: Draft, step: QuestionStep): View {
  if (allQuestionsDone(draft)) return 'quote'
  return (
    questionSteps[questionSteps.indexOf(step) + 1] ?? nextUnfinishedView(draft)
  )
}

/** Any step already reached is open. The quote needs every answer. */
export function canVisit(draft: Draft, view: View) {
  const next = nextUnfinishedView(draft)
  if (view === 'quote') return next === 'quote'
  return (
    draft.visited.includes(view) || views.indexOf(view) <= views.indexOf(next)
  )
}

export type StepStatus = 'todo' | 'done' | 'attention'

/** Warns only about a step the customer has already been to and left. */
export function viewStatus(
  draft: Draft,
  view: View,
  current: View,
): StepStatus {
  if (view === 'quote') {
    if (!allQuestionsDone(draft)) return 'todo'
    if (draft.quote.status === 'ready') return 'done'
    return ['failed', 'unavailable'].includes(draft.quote.status)
      ? 'attention'
      : 'todo'
  }
  if (isStepDone(draft, view)) return 'done'
  const wasLeft = draft.visited.includes(view) && view !== current
  return wasLeft || draft.completed.includes(view) ? 'attention' : 'todo'
}

export function stageStatus(
  draft: Draft,
  stage: Stage,
  current: View,
): StepStatus {
  const statuses = stage.views.map((view) => viewStatus(draft, view, current))
  if (statuses.includes('attention')) return 'attention'
  return statuses.length > 0 && statuses.every((status) => status === 'done')
    ? 'done'
    : 'todo'
}

/** Opens what needs attention first, otherwise the start of the stage. */
export const stageEntry = (draft: Draft, stage: Stage, current: View) =>
  stage.views.find(
    (view) => viewStatus(draft, view, current) === 'attention',
  ) ?? stage.views[0]

export const hasProgress = ({
  answers,
  completed,
}: Pick<Draft, 'answers' | 'completed'>) =>
  completed.length > 0 ||
  JSON.stringify(answers) !== JSON.stringify(emptyAnswers)

import { MotionConfig, motion } from 'motion/react'
import { type ComponentType, type ReactNode, useEffect } from 'react'

import { useMediaQuery } from '@/lib/use-media-query'

import { preloadCoverPhotos } from './assets/cover-photos'
import { DemoControls } from './components/DemoControls'
import { DemoGuide } from './components/DemoGuide'
import { SaveIndicator } from './components/SaveIndicator'
import { StepBar, StepList } from './components/StepList'
import { type View, viewTitles } from './model/steps'
import { AcceptScreen } from './screens/AcceptScreen'
import { ConfirmationScreen } from './screens/ConfirmationScreen'
import { PaymentScreen } from './screens/PaymentScreen'
import {
  ActivityScreen,
  BusinessScreen,
  ContactScreen,
  CoverScreen,
  DetailsScreen,
} from './screens/QuestionScreens'
import { QuoteScreen } from './screens/QuoteScreen'
import { ResumeScreen } from './screens/ResumeScreen'
import { useQuote } from './state/quote-context'

const screens: Record<View, ComponentType> = {
  activity: ActivityScreen,
  business: BusinessScreen,
  contact: ContactScreen,
  cover: CoverScreen,
  details: DetailsScreen,
  quote: QuoteScreen,
  accept: AcceptScreen,
  pay: PaymentScreen,
  confirmation: ConfirmationScreen,
}

export function QuoteFlow() {
  const { state, saveStatus, openView } = useQuote()
  const { view } = state

  // The step bar is used below this width, and the save status sits under it.
  const isWide = useMediaQuery('(min-width: 64rem)')
  const isStatusInHeader = isWide || view === 'resume'
  // Said once, on the first question, so later screens stay calm. A failed
  // save always shows.
  const isStatusShown = view === 'activity' || saveStatus === 'failed'
  const saveIndicator = isStatusShown && <SaveIndicator status={saveStatus} />

  useEffect(preloadCoverPhotos, [])

  useEffect(() => {
    const title = view === 'resume' ? 'Welcome back' : viewTitles[view]
    document.title = `${title} | Cover`
    window.scrollTo?.({ top: 0 })
  }, [view])

  return (
    <MotionConfig reducedMotion="user">
      <div className="mx-auto flex min-h-svh w-full max-w-6xl flex-col gap-8 px-4 py-6 sm:px-8 lg:gap-12 lg:py-10">
        <header className="flex min-h-8 items-center justify-between gap-x-6">
          <p className="font-serif text-3xl font-bold">Cover</p>
          <div className="flex min-w-0 items-center gap-6">
            <DemoGuide />
            {isStatusInHeader && saveIndicator}
          </div>
        </header>
        <main className="grow">
          {view === 'resume' ? (
            <ResumeScreen />
          ) : (
            <JourneyScreen
              view={view}
              onOpen={openView}
              belowProgress={!isStatusInHeader && saveIndicator}
            />
          )}
        </main>
        <footer>
          <DemoControls />
        </footer>
      </div>
    </MotionConfig>
  )
}

function JourneyScreen({
  view,
  onOpen,
  belowProgress,
}: {
  view: View
  onOpen: (view: View) => void
  belowProgress?: ReactNode
}) {
  const { state } = useQuote()
  const Screen = screens[view]
  return (
    <div className="grid items-start gap-8 lg:grid-cols-[16rem_1fr] lg:gap-16">
      <nav
        aria-label="Progress"
        // Follows the page only when the whole list fits on the screen.
        className="lg:[@media(min-height:32rem)]:sticky lg:[@media(min-height:32rem)]:top-10"
      >
        <div className="-ml-2 hidden lg:block">
          <StepList draft={state} view={view} onOpen={onOpen} />
        </div>
        <div className="grid gap-1 lg:hidden">
          <StepBar draft={state} view={view} onOpen={onOpen} />
          <div className="justify-self-end">{belowProgress}</div>
        </div>
      </nav>
      <motion.div
        key={view}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="max-w-3xl min-w-0"
      >
        <Screen />
      </motion.div>
    </div>
  )
}

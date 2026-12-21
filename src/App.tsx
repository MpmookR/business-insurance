import {
  LocalDraftStorage,
  QuoteFlow,
  QuoteProvider,
  SimulatedQuoteService,
} from '@/features/quote'
import { useSelectionColour } from '@/lib/use-selection-colour'

const quoteService = new SimulatedQuoteService()
const draftStorage = new LocalDraftStorage()

function App() {
  useSelectionColour()

  return (
    <QuoteProvider quoteService={quoteService} draftStorage={draftStorage}>
      <QuoteFlow />
    </QuoteProvider>
  )
}

export default App

import {
  LocalDraftStorage,
  QuoteFlow,
  QuoteProvider,
  SimulatedPurchaseService,
  SimulatedQuoteService,
} from '@/features/quote'
import { useSelectionColour } from '@/lib/use-selection-colour'

const quoteService = new SimulatedQuoteService()
const purchaseService = new SimulatedPurchaseService()
const draftStorage = new LocalDraftStorage()

function App() {
  useSelectionColour()

  return (
    <QuoteProvider
      quoteService={quoteService}
      purchaseService={purchaseService}
      draftStorage={draftStorage}
    >
      <QuoteFlow />
    </QuoteProvider>
  )
}

export default App

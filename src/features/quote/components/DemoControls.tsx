import { Button } from '@/components/ui/button'

import { useQuote } from '../state/quote-context'

/** For whoever is reviewing the prototype. Not part of the customer journey. */
export function DemoControls() {
  const { restart } = useQuote()
  return (
    <details className="rounded-lg border border-dashed px-5 py-2">
      <summary className="min-h-11 cursor-pointer content-center font-medium">
        Demo controls
      </summary>
      <div className="flex flex-wrap items-center gap-x-8 gap-y-3 pb-3">
        <Button variant="outline" onClick={restart}>
          Reset the prototype
        </Button>
        <p className="basis-full">
          To see a payment fail, choose the declined test card at checkout.
        </p>
      </div>
    </details>
  )
}

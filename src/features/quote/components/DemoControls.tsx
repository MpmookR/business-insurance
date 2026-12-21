import { Button } from '@/components/ui/button'

import { useQuote } from '../state/quote-context'
import { Checkbox } from './Checkbox'

/** For whoever is reviewing the prototype. Not part of the customer journey. */
export function DemoControls() {
  const { state, failNextQuote, setFailNextQuote, restart } = useQuote()
  const canStillFail = state.policy === null

  return (
    <details className="rounded-lg border border-dashed px-5 py-2">
      <summary className="min-h-11 cursor-pointer content-center font-medium">
        Demo controls
      </summary>
      <div className="grid gap-4 pb-3 sm:grid-cols-[1fr_auto] sm:items-start sm:gap-8">
        {canStillFail && (
          <div>
            <Checkbox
              label="Make the next price update fail"
              aria-describedby="demo-failure-hint"
              checked={failNextQuote}
              onChange={(event) => setFailNextQuote(event.target.checked)}
            />
            <p id="demo-failure-hint" className="pl-8 text-muted-foreground">
              It fails once, so “Try again” works. To see a payment fail, use
              the declined test card.
            </p>
          </div>
        )}
        <Button
          variant="outline"
          className="justify-self-start text-base"
          onClick={restart}
        >
          Reset the prototype
        </Button>
      </div>
    </details>
  )
}

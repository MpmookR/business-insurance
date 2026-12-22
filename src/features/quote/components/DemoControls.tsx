import type { ReactNode } from 'react'

import { Button } from '@/components/ui/button'

import { useQuote } from '../state/quote-context'
import { Checkbox } from './Checkbox'
import { Disclosure } from './Disclosure'

/** For whoever is reviewing the prototype. Not part of the customer journey. */
export function DemoControls() {
  const { state, failNextQuote, setFailNextQuote, restart } = useQuote()
  const isBought = state.policy !== null

  return (
    <div className="rounded-xl border border-dashed px-5 py-2">
      <Disclosure heading="h2" title="Demo controls">
        <DemoTopic title="Start over">
          <p>
            This clears every answer, the quote and the policy, then takes you
            back to the first question.
          </p>
          <Button
            variant="outline"
            className="justify-self-start text-base"
            onClick={restart}
          >
            Clear everything
          </Button>
        </DemoTopic>
        <DemoTopic title="See a price update fail">
          {isBought ? (
            <AlreadyBought />
          ) : (
            <Steps>
              <li>
                Tick this box:
                <Checkbox
                  label="Make the next price update fail"
                  checked={failNextQuote}
                  onChange={(event) => setFailNextQuote(event.target.checked)}
                />
              </li>
              <li>
                On the quote page, press “Get my price”. If you already have a
                price, change the employees from 2 to 4 and save.
              </li>
              <li>
                When the error shows, press “Try again”. It works the second
                time.
              </li>
            </Steps>
          )}
        </DemoTopic>
        <DemoTopic title="See a payment fail">
          {isBought ? (
            <AlreadyBought />
          ) : (
            <Steps>
              <li>Accept your quote to reach the Pay page.</li>
              <li>
                Under “Pay with”, choose “Test card: card is declined”. Then
                pay.
              </li>
              <li>
                When the error shows, choose “Test card: payment works” and pay
                again.
              </li>
            </Steps>
          )}
        </DemoTopic>
      </Disclosure>
    </div>
  )
}

function DemoTopic({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <Disclosure heading="h3" title={title} className="border-t py-1">
      <div className="grid gap-4 pt-1 pb-4">{children}</div>
    </Disclosure>
  )
}

function Steps({ children }: { children: ReactNode }) {
  return <ol className="grid list-decimal gap-2 pl-6">{children}</ol>
}

function AlreadyBought() {
  return <p>You’ve already bought this policy. Start over to try this.</p>
}

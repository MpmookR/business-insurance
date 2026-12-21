import { Button } from '@/components/ui/button'

import { type TestCard, testCards } from '../model/purchase'

/** The only cards this demo accepts, with a shortcut to fill each one in. */
export function TestCards({ onUse }: { onUse: (card: TestCard) => void }) {
  return (
    <section
      aria-labelledby="test-cards-title"
      className="grid gap-4 rounded-xl border border-dashed p-6"
    >
      <div className="grid gap-1">
        <h2 id="test-cards-title" className="font-serif text-2xl font-semibold">
          This is a demo payment
        </h2>
        <p>
          No money is taken. Use a test card, and please don’t enter a real one.
        </p>
      </div>
      <ul className="grid gap-3">
        {testCards.map((card) => (
          <li
            key={card.number}
            className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2"
          >
            <span className="grid">
              <span className="font-medium">{card.label}</span>
              <span className="text-muted-foreground tabular-nums">
                {card.number}
              </span>
            </span>
            <Button
              type="button"
              variant="outline"
              className="text-base"
              onClick={() => onUse(card)}
            >
              Use this card
              <span className="sr-only">: {card.label.toLowerCase()}</span>
            </Button>
          </li>
        ))}
      </ul>
    </section>
  )
}

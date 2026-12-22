import { CreditCardIcon } from 'lucide-react'
import type { ComponentProps, ReactNode } from 'react'

import { cn } from '@/lib/utils'

import { type PaymentMethod, testCards } from '../model/purchase'
import { FieldLegend, fieldInset } from './FieldText'
import { RevealQuestion } from './RevealQuestion'

interface PaymentMethodsProps {
  method: PaymentMethod
  /** The registered radio input, shared by every method. */
  radio: ComponentProps<'input'>
  /** The fields that open under "Card". */
  cardFields: ReactNode
}

/**
 * Ways to pay, listed like a checkout's. The test cards sit where a saved
 * wallet would, so paying with one needs no typing.
 */
export function PaymentMethods({
  method,
  radio,
  cardFields,
}: PaymentMethodsProps) {
  return (
    <fieldset>
      <FieldLegend>Pay with</FieldLegend>
      <p className={cn('mb-3 text-sm text-muted-foreground', fieldInset)}>
        This is a demo, so no money is taken. Please don’t enter a real card.
      </p>
      <div className="divide-y overflow-hidden rounded-xl border bg-white">
        <div className={cn(method === 'card' && 'bg-green-light')}>
          <MethodOption value="card" radio={radio}>
            <span className="grow font-medium">Card</span>
            <CreditCardIcon aria-hidden className="size-5" />
          </MethodOption>
          <RevealQuestion
            isOpen={method === 'card'}
            className="grid gap-4 px-4 pt-1 pb-5"
          >
            {cardFields}
          </RevealQuestion>
        </div>
        {testCards.map((card) => (
          <MethodOption
            key={card.id}
            value={card.id}
            radio={radio}
            className={cn(method === card.id && 'bg-green-light')}
          >
            <span className="grid grow">
              <span className="font-medium">
                Test card: {card.label.toLowerCase()}
              </span>
              <span className="text-sm text-muted-foreground tabular-nums">
                {card.number}
              </span>
            </span>
          </MethodOption>
        ))}
      </div>
    </fieldset>
  )
}

function MethodOption({
  value,
  radio,
  className,
  children,
}: {
  value: PaymentMethod
  radio: ComponentProps<'input'>
  className?: string
  children: ReactNode
}) {
  return (
    <label
      className={cn(
        'flex min-h-14 cursor-pointer items-center gap-3 px-4 py-3 has-focus-visible:outline-2 has-focus-visible:-outline-offset-4 has-focus-visible:outline-ring',
        className,
      )}
    >
      <input
        type="radio"
        value={value}
        className="size-5 shrink-0 accent-green outline-none"
        {...radio}
      />
      {children}
    </label>
  )
}

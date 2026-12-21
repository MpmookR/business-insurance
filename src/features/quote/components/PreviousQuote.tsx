import { Badge } from '@/components/ui/badge'
import { formatPounds } from '@/lib/format'

import { countEmployees, type PreviousPrice } from '../model/quote'

interface PreviousQuoteProps extends PreviousPrice {
  note?: string
}

/** The old price, clearly marked as one that can't be bought. */
export function PreviousQuote({
  monthlyPrice,
  employees,
  note = 'Your previous price is no longer available because your details or cover have changed.',
}: PreviousQuoteProps) {
  return (
    <div className="mt-2 grid gap-3 border-t pt-5 text-muted-foreground">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <div>
          <p>Previous quote · {countEmployees(employees)}</p>
          <p className="text-xl font-semibold">
            <s>{formatPounds(monthlyPrice)} a month</s>
          </p>
        </div>
        <Badge variant="destructive" className="h-auto px-3 py-1 text-sm">
          No longer valid
        </Badge>
      </div>
      <p>{note}</p>
    </div>
  )
}

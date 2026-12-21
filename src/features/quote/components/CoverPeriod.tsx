import { formatDate, policyEndDate } from '@/lib/format'

/** The first and last day of cover. */
export function CoverPeriod({ startDate }: { startDate: string }) {
  return (
    <p className="text-muted-foreground">
      {formatDate(startDate)} to {formatDate(policyEndDate(startDate))}
    </p>
  )
}

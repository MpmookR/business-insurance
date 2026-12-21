export interface Figure {
  label: string
  amount: string
  note: string
}

/** One amount the customer needs to know. Limit and excess look the same. */
export function CoverFigure({ label, amount, note }: Figure) {
  return (
    <span className="grid content-start gap-1">
      <span className="font-semibold">{label}</span>
      <span className="text-3xl font-semibold">{amount}</span>
      <span>{note}</span>
    </span>
  )
}

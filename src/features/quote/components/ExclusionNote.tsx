import { TriangleAlertIcon } from 'lucide-react'

/** Kept small, so it doesn't compete with the covers or the price. */
export function ExclusionNote() {
  return (
    <section aria-labelledby="exclusion-title" className="flex gap-4">
      <TriangleAlertIcon aria-hidden className="size-6 shrink-0 fill-amber" />
      <div className="grid gap-1">
        <h2 id="exclusion-title" className="text-xl font-semibold">
          What isn’t covered
        </h2>
        <p className="font-medium">Stock spoilage</p>
        <p>
          If your ingredients or baked goods go off, your insurance won’t cover
          the cost of replacing them.
        </p>
      </div>
    </section>
  )
}

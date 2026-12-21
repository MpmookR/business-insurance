import { TriangleAlertIcon } from 'lucide-react'

/** A quiet version of NotIncluded, so it doesn't compete with the covers. */
export function ExclusionNote() {
  return (
    <section
      aria-labelledby="exclusion-title"
      className="flex gap-4 border-t pt-6"
    >
      <TriangleAlertIcon aria-hidden className="size-6 shrink-0 fill-amber" />
      <div className="grid gap-1">
        <h2 id="exclusion-title" className="text-xl font-semibold">
          What isn’t covered
        </h2>
        <p>
          Ingredients or finished goods that go off. Your insurance won’t pay
          for these. This is called stock spoilage.
        </p>
      </div>
    </section>
  )
}

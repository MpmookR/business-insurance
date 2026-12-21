import { CircleSlashIcon } from 'lucide-react'

/** A quiet version of NotIncluded, so it doesn't compete with the covers. */
export function ExclusionNote() {
  return (
    <section
      aria-labelledby="exclusion-title"
      className="flex gap-3 border-t pt-6"
    >
      <CircleSlashIcon aria-hidden className="mt-1 size-5 shrink-0" />
      <div className="grid gap-1">
        <h2 id="exclusion-title" className="text-lg font-semibold">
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

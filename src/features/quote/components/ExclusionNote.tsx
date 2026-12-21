import { InfoIcon, TriangleAlertIcon } from 'lucide-react'

interface ExclusionNoteProps {
  /** The last chance to notice it before buying, so the icon is stronger. */
  isFinalCheck?: boolean
}

/** Kept small, so it doesn't compete with the covers or the price. */
export function ExclusionNote({ isFinalCheck = false }: ExclusionNoteProps) {
  const Icon = isFinalCheck ? TriangleAlertIcon : InfoIcon
  return (
    <section
      aria-labelledby="exclusion-title"
      className="flex gap-3 rounded-xl bg-amber-tint p-6"
    >
      <Icon aria-hidden className="mt-0.5 size-6 shrink-0 text-amber-dark" />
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

import { InfoIcon, type LucideIcon, TriangleAlertIcon } from 'lucide-react'

type Stage = 'choose' | 'quote' | 'accept' | 'policy'

const explanation =
  'Stock spoilage isn’t covered. If your ingredients or baked goods go off, your insurance won’t pay to replace them.'

const notes: Record<Stage, { title: string; text?: string; Icon: LucideIcon }> =
  {
    choose: { title: 'Good to know', text: explanation, Icon: InfoIcon },
    // Short, because the cover step has already explained it.
    quote: { title: 'Not covered: Stock spoilage', Icon: InfoIcon },
    // The last chance to notice it before buying, so the icon is stronger.
    accept: {
      title: 'Before you accept: what isn’t covered',
      text: explanation,
      Icon: TriangleAlertIcon,
    },
    policy: { title: 'What isn’t covered', text: explanation, Icon: InfoIcon },
  }

/** Kept small, so it doesn't compete with the covers or the price. */
export function ExclusionNote({ stage }: { stage: Stage }) {
  const { title, text, Icon } = notes[stage]
  return (
    <section
      aria-labelledby="exclusion-title"
      className="flex gap-2.5 rounded-lg bg-amber-tint px-4 py-3 text-sm"
    >
      <Icon aria-hidden className="mt-0.5 size-4 shrink-0 text-amber-dark" />
      <div className="grid gap-0.5">
        <h2 id="exclusion-title" className="font-semibold">
          {title}
        </h2>
        {text && <p>{text}</p>}
      </div>
    </section>
  )
}

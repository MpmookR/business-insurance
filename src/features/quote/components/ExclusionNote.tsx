import { InfoIcon, type LucideIcon, TriangleAlertIcon } from 'lucide-react'

import { Disclosure } from './Disclosure'

type Stage = 'choose' | 'quote' | 'accept' | 'policy'

const explanation =
  'This policy doesn’t cover stock spoilage, such as ingredients or baked goods that go off, even if your fridge or freezer breaks down.'

const notes: Record<
  Stage,
  { title: string; text: string; Icon: LucideIcon; isCollapsible?: boolean }
> = {
  choose: { title: 'Good to know', text: explanation, Icon: InfoIcon },
  // Closed at first, because the cover step has already explained it.
  quote: {
    title: 'Not covered: Stock spoilage',
    text: explanation,
    Icon: InfoIcon,
    isCollapsible: true,
  },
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
  const { title, text, Icon, isCollapsible } = notes[stage]

  if (isCollapsible) {
    return (
      <Disclosure
        heading="h2"
        headingClassName="font-semibold"
        className="rounded-lg bg-amber-tint px-4 text-sm"
        title={
          <span className="flex items-center gap-2.5">
            <Icon aria-hidden className="size-4 shrink-0 text-amber-dark" />
            {title}
          </span>
        }
      >
        <p className="pb-3 pl-6.5">{text}</p>
      </Disclosure>
    )
  }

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
        <p>{text}</p>
      </div>
    </section>
  )
}

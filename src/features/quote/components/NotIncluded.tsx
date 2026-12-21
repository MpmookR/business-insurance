import { CircleSlashIcon } from 'lucide-react'

import stockSpoilageImage from '../assets/stock-spoilage.jpg'

/** Information only, so it has no checkbox and no selected style. */
export function NotIncluded({
  title = 'Not included in this quote',
}: {
  title?: string
}) {
  return (
    <section aria-labelledby="not-included" className="grid gap-4">
      <h2 id="not-included" className="font-serif text-3xl font-semibold">
        {title}
      </h2>
      <div className="grid overflow-hidden rounded-xl border bg-white sm:grid-cols-[2fr_3fr]">
        {/* Decorative: the text beside it says everything the picture does. */}
        <img
          src={stockSpoilageImage}
          alt=""
          className="aspect-video size-full border-b object-cover sm:aspect-auto sm:border-r sm:border-b-0"
        />
        <div className="grid content-start justify-items-start gap-3 p-6">
          <p className="flex items-center gap-2 rounded-full bg-pink px-3 py-1 font-medium text-black">
            <CircleSlashIcon aria-hidden className="size-4 shrink-0" />
            Not covered
          </p>
          <div>
            <h3 className="font-serif text-2xl font-semibold">Your stock</h3>
            <p className="font-medium">Stock spoilage</p>
          </div>
          <p className="text-muted-foreground">
            If your ingredients or finished goods go off, you can’t claim for
            them. This is called an exclusion: something your insurance won’t
            pay for.
          </p>
        </div>
      </div>
    </section>
  )
}

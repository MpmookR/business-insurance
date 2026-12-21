import {
  ChevronRightIcon,
  CircleCheckIcon,
  CircleXIcon,
  InfoIcon,
  type LucideIcon,
  XIcon,
} from 'lucide-react'
import { type ReactNode, useId } from 'react'

import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { cn } from '@/lib/utils'

import type { Photo } from '../assets/cover-photos'
import type { CoverDetails } from '../model/cover-details'
import { CoverFigure } from './CoverFigure'

interface CoverDetailsDialogProps {
  details: CoverDetails
  photo: Photo
  limit: string
  className?: string
}

/** A text button that opens a longer explanation of one cover. */
export function CoverDetailsDialog({
  details,
  photo,
  limit,
  className,
}: CoverDetailsDialogProps) {
  const { title, summary, story, limitNote, excess, covered, notCovered } =
    details
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          className={cn(
            '-mx-2 h-auto min-h-11 gap-2 px-2 text-left text-base whitespace-normal',
            className,
          )}
        >
          <InfoIcon aria-hidden className="size-5" />
          <span className="underline underline-offset-4">
            What’s covered and what’s not
          </span>
          <span className="sr-only">: {title.toLowerCase()}</span>
          <ChevronRightIcon aria-hidden className="size-5" />
        </Button>
      </DialogTrigger>
      <DialogContent
        showCloseButton={false}
        className="flex max-h-dvh flex-col overflow-hidden border bg-background p-0 text-base max-sm:h-dvh max-sm:max-w-none max-sm:rounded-none max-sm:border-0 sm:max-h-[90dvh] sm:max-w-2xl"
      >
        {/* Scrolls inside the rounded corners, so the scrollbar is clipped. */}
        <div className="scrollbar-muted overflow-y-auto">
          <div className="sticky top-0 z-10 flex items-center justify-between gap-4 bg-background py-2 pr-3 pl-6 sm:pl-8">
            <p className="text-muted-foreground">Cover details</p>
            <DialogClose asChild>
              <Button type="button" variant="ghost" size="icon">
                <XIcon aria-hidden className="size-6" />
                <span className="sr-only">Close</span>
              </Button>
            </DialogClose>
          </div>
          <div className="grid gap-8 px-6 pb-8 sm:px-8">
            <div className="grid gap-3">
              <DialogTitle className="font-serif text-3xl leading-tight font-semibold">
                {title}
              </DialogTitle>
              <DialogDescription className="text-lg">
                {summary}
              </DialogDescription>
            </div>
            <div className="grid gap-4">
              {/* Decorative: the story below it says what matters. */}
              <img
                {...photo}
                sizes="(min-width: 640px) 672px, 100vw"
                alt=""
                className="aspect-video w-full rounded-xl border object-cover"
              />
              <div className="grid gap-1">
                <h3 className="text-xl font-semibold">{story.title}</h3>
                <p>{story.text}</p>
              </div>
            </div>
            <div className="grid gap-6 rounded-xl bg-green-light p-6 sm:auto-cols-fr sm:grid-flow-col">
              <CoverFigure
                label="Your cover limit"
                amount={limit}
                note={limitNote}
              />
              {excess && <CoverFigure {...excess} />}
            </div>
            <DetailSection title="What could be covered?">
              {covered.map((item) => (
                <IconRow
                  key={item.title}
                  Icon={CircleCheckIcon}
                  iconClass="text-green"
                >
                  <span className="font-semibold">{item.title}</span>
                  <span className="block">{item.example}</span>
                </IconRow>
              ))}
            </DetailSection>
            <DetailSection title="What’s not covered?">
              {notCovered.map((item) => (
                <IconRow key={item} Icon={CircleXIcon} iconClass="text-red">
                  {item}
                </IconRow>
              ))}
            </DetailSection>
            <p className="text-muted-foreground">
              These are examples only. What’s covered depends on the policy
              terms and exclusions.
            </p>
            <DialogClose asChild>
              <Button type="button" size="lg" className="text-base">
                Got it, back to my cover
              </Button>
            </DialogClose>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

function DetailSection({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  const id = useId()
  return (
    <section aria-labelledby={id} className="grid gap-4">
      <h3 id={id} className="font-serif text-2xl font-semibold">
        {title}
      </h3>
      <ul className="grid gap-4">{children}</ul>
    </section>
  )
}

function IconRow({
  Icon,
  iconClass,
  children,
}: {
  Icon: LucideIcon
  iconClass: string
  children: ReactNode
}) {
  return (
    <li className="flex gap-3">
      <Icon aria-hidden className={cn('mt-0.5 size-5 shrink-0', iconClass)} />
      <div>{children}</div>
    </li>
  )
}

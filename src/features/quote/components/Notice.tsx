import { cva, type VariantProps } from 'class-variance-authority'
import { CircleAlertIcon, InfoIcon } from 'lucide-react'
import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

const noticeVariants = cva('flex gap-3 rounded-lg border p-5', {
  variants: {
    tone: {
      info: 'border-transparent bg-red-tint text-black',
      error: 'border-red bg-red-tint text-black',
    },
  },
  defaultVariants: { tone: 'info' },
})

const icons = {
  info: InfoIcon,
  error: CircleAlertIcon,
}

interface NoticeProps extends VariantProps<typeof noticeVariants> {
  title: string
  children: ReactNode
  className?: string
}

export function Notice({ title, tone, children, className }: NoticeProps) {
  const Icon = icons[tone ?? 'info']
  return (
    <div className={cn(noticeVariants({ tone }), className)}>
      <Icon aria-hidden className="mt-0.5 size-5 shrink-0 text-red" />
      <div className="grid gap-1">
        <p className="font-semibold">{title}</p>
        <div>{children}</div>
      </div>
    </div>
  )
}

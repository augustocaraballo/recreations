import type { ReactNode } from 'react'
import { cn } from '@/system/lib/utils'

export type BadgeColor = 'red' | 'orange' | 'yellow' | 'green' | 'sky' | 'royal' | 'gray'
export type BadgeEmphasis = 'solid' | 'subtle' | 'outline' | 'text'

// Full class names written out so Tailwind can find them. See DESIGN.md › Badges.
const styles: Record<BadgeEmphasis, Record<BadgeColor, string>> = {
  solid: {
    red: 'bg-red-7 text-white',
    orange: 'bg-orange-7 text-white',
    yellow: 'bg-yellow-7 text-white',
    green: 'bg-green-7 text-white',
    sky: 'bg-sky-7 text-white',
    royal: 'bg-royal-7 text-white',
    gray: 'bg-gray-7 text-white',
  },
  subtle: {
    red: 'bg-red-1 text-red-8',
    orange: 'bg-orange-1 text-orange-8',
    yellow: 'bg-yellow-1 text-yellow-8',
    green: 'bg-green-1 text-green-8',
    sky: 'bg-sky-1 text-sky-8',
    royal: 'bg-royal-1 text-royal-8',
    gray: 'bg-gray-1 text-gray-8',
  },
  outline: {
    red: 'border border-red-5 text-red-7',
    orange: 'border border-orange-5 text-orange-7',
    yellow: 'border border-yellow-5 text-yellow-7',
    green: 'border border-green-5 text-green-7',
    sky: 'border border-sky-5 text-sky-7',
    royal: 'border border-royal-5 text-royal-7',
    gray: 'border border-gray-5 text-gray-7',
  },
  text: {
    red: 'text-red-7',
    orange: 'text-orange-7',
    yellow: 'text-yellow-7',
    green: 'text-green-7',
    sky: 'text-sky-7',
    royal: 'text-royal-7',
    gray: 'text-gray-7',
  },
}

type BadgeProps = {
  color: BadgeColor
  emphasis: BadgeEmphasis
  children: ReactNode
}

export function Badge({ color, emphasis, children }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex h-5 items-center rounded-badge px-1.5 text-label whitespace-nowrap',
        styles[emphasis][color],
      )}
    >
      {children}
    </span>
  )
}

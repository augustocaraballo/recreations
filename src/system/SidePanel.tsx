import { XIcon } from '@phosphor-icons/react'
import type { ReactNode } from 'react'
import { cn } from '@/system/lib/utils'

// The right panel of the configurators (DESIGN.md › Panel lateral). Pieces 14, 16 and 17.
// The header stays put; the sections (children) scroll below it when the panel is
// shorter. The X is drawn and does nothing.

type SidePanelProps = {
  title: string
  // Radius, border and shadow, as it floats in the configurators; the piece places it.
  floating?: boolean
  className?: string
  children: ReactNode
}

export function SidePanel({ title, floating = false, className, children }: SidePanelProps) {
  return (
    <aside
      className={cn(
        'flex w-80 flex-col divide-y divide-gray-3 border-l border-gray-3 bg-white',
        floating && 'overflow-hidden rounded-md border shadow-lg',
        className,
      )}
    >
      <div className="flex shrink-0 items-center justify-between gap-2 py-3 pr-3 pl-4">
        <h2 className="text-heading-md text-gray-9">{title}</h2>
        <button
          type="button"
          className="grid size-8 place-items-center rounded-sm text-gray-7 outline-none hover:bg-gray-1 focus-visible:ring-2 focus-visible:ring-sky-5"
        >
          <XIcon size={16} />
        </button>
      </div>
      <div className="min-h-0 flex-1 divide-y divide-gray-3 overflow-y-auto">{children}</div>
    </aside>
  )
}

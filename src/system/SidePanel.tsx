import { XIcon } from '@phosphor-icons/react'
import type { ReactNode } from 'react'
import { cn } from '@/system/lib/utils'

// The right panel of the configurators (DESIGN.md › Panel lateral). Pieces 14, 16 and 17.
// The header stays put; the sections (children) scroll below it when the panel is
// shorter. The X closes the panel when the piece passes `onClose`; otherwise it is drawn
// and does nothing. Fleet's node panel (fleet.md §3.4) is the node itself: its icon, its
// name (if it has one) and its id below, in a header 8 px tall above and below.

type SidePanelProps = {
  title?: ReactNode
  // A named component's type icon (DESIGN.md › Íconos), left of the title.
  icon?: ReactNode
  // Below the title, 2 px closer than its line; with it, the header is 8 px tall above and
  // below and the title is heading.sm (Fleet).
  subtitle?: ReactNode
  // Radius, border and shadow, as it floats in the configurators; the piece places it.
  floating?: boolean
  className?: string
  // Without it the header has no X: a panel that is part of the view (Fleet's editor).
  closable?: boolean
  onClose?: () => void
  children: ReactNode
}

export function SidePanel({
  title,
  icon,
  subtitle,
  floating = false,
  className,
  closable = true,
  onClose,
  children,
}: SidePanelProps) {
  return (
    <aside
      className={cn(
        'flex w-80 flex-col divide-y divide-gray-3 border-l border-gray-3 bg-white',
        floating && 'overflow-hidden rounded-md border shadow-lg',
        className,
      )}
    >
      <div className={cn('flex shrink-0 items-center justify-between gap-2 pr-3 pl-4', subtitle ? 'py-2' : 'py-3')}>
        <div className="flex min-w-0 items-center gap-2">
          {icon}
          <div className="flex min-w-0 flex-col">
            {title && (
              <h2 className={cn('truncate text-gray-9', subtitle ? 'text-heading-sm' : 'text-heading-md')}>{title}</h2>
            )}
            {subtitle && <div className={cn(title && '-mt-0.5')}>{subtitle}</div>}
          </div>
        </div>
        {closable && (
          <button
            type="button"
            onClick={onClose}
            className="grid size-8 place-items-center rounded-sm text-gray-7 outline-none hover:bg-gray-1 focus-visible:ring-2 focus-visible:ring-sky-5"
          >
            <XIcon size={16} />
          </button>
        )}
      </div>
      <div className="min-h-0 flex-1 divide-y divide-gray-3 overflow-y-auto">{children}</div>
    </aside>
  )
}

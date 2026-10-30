import { PlusIcon } from '@phosphor-icons/react'
import { cn } from '@/system/lib/utils'
import { Button } from '@/system/ui/button'

// A tab in a row with a gray 3 bottom border; the active one in royal 5 with a 2 px
// indicator over that border (DESIGN.md › Roles). Clicking does nothing.
export function Tab({ label, active = false }: { label: string; active?: boolean }) {
  return (
    <button
      className={cn(
        '-mb-px h-10 border-b-2 text-body',
        active ? 'border-royal-5 font-semibold text-royal-5' : 'border-transparent text-gray-7 hover:text-royal-6',
      )}
    >
      {label}
    </button>
  )
}

// The + beside a row of tabs, always this one (DESIGN.md › Pestañas): secondary, 24 × 24,
// centered in the 40 px row, so 8 px of air above the gray line. Also beside a section
// title in a panel; `label` is its accessible name.
export function TabAddButton({ label, onClick }: { label?: string; onClick?: () => void }) {
  return (
    <Button variant="secondary" className="size-6 px-0" aria-label={label} onClick={onClick}>
      <PlusIcon size={16} className="text-gray-7" />
    </Button>
  )
}

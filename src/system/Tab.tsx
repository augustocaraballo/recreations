import { cn } from '@/system/lib/utils'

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

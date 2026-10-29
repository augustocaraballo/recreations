import type { Icon } from '@phosphor-icons/react'
import { cn } from '@/system/lib/utils'

type SegmentedControlProps = {
  // With an icon, the segment shows only the icon and the label is its aria-label.
  options: { key: string; label: string; icon?: Icon }[]
  activeKey: string
  // Without it the control is drawn only (the pieces); the base-app-banco review page
  // switches banks with it.
  onChange?: (key: string) => void
  // Lower (28 px) with 13 px text, for a compact view header or a toolbar inside a panel.
  // The default stays 32 px.
  compact?: boolean
}

// DESIGN.md › Control segmentado.
export function SegmentedControl({ options, activeKey, onChange, compact = false }: SegmentedControlProps) {
  return (
    <div className={cn('flex items-center rounded-sm bg-gray-2', compact ? 'h-7 gap-0.5 p-0.5' : 'h-8 gap-1 p-1')}>
      {options.map(({ key, label, icon: SegmentIcon }) => (
        <button
          key={key}
          type="button"
          aria-label={SegmentIcon && label}
          onClick={() => onChange?.(key)}
          className={cn(
            'h-6 rounded-badge text-body outline-none focus-visible:ring-2 focus-visible:ring-sky-5',
            compact && 'text-caption',
            SegmentIcon ? cn('flex items-center', compact ? 'px-1.5' : 'px-2') : compact ? 'px-2.5' : 'px-3',
            key === activeKey ? 'bg-white font-semibold text-gray-9 shadow-sm' : 'text-gray-7',
          )}
        >
          {SegmentIcon ? <SegmentIcon size={16} /> : label}
        </button>
      ))}
    </div>
  )
}

import { cn } from '@/system/lib/utils'

type SegmentedControlProps = {
  options: { key: string; label: string }[]
  activeKey: string
}

// DESIGN.md › Control segmentado. Drawn only: no piece switches it yet.
export function SegmentedControl({ options, activeKey }: SegmentedControlProps) {
  return (
    <div className="flex h-8 items-center gap-1 rounded-sm bg-gray-2 p-1">
      {options.map(({ key, label }) => (
        <button
          key={key}
          type="button"
          className={cn(
            'h-6 rounded-badge px-3 text-body outline-none focus-visible:ring-2 focus-visible:ring-sky-5',
            key === activeKey ? 'bg-white font-semibold text-gray-9 shadow-sm' : 'text-gray-7',
          )}
        >
          {label}
        </button>
      ))}
    </div>
  )
}

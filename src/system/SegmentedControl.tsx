import { cn } from '@/system/lib/utils'

type SegmentedControlProps = {
  options: { key: string; label: string }[]
  activeKey: string
  // Without it the control is drawn only (the pieces); the base-app-banco review page
  // switches banks with it.
  onChange?: (key: string) => void
}

// DESIGN.md › Control segmentado.
export function SegmentedControl({ options, activeKey, onChange }: SegmentedControlProps) {
  return (
    <div className="flex h-8 items-center gap-1 rounded-sm bg-gray-2 p-1">
      {options.map(({ key, label }) => (
        <button
          key={key}
          type="button"
          onClick={() => onChange?.(key)}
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

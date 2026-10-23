import { t } from '@/i18n'
import { Badge, badgeColors, badgeEmphases, type BadgeColor, type BadgeEmphasis } from '@/system/Badge'
import { cn } from '@/system/lib/utils'
import { SidePanel } from '@/system/SidePanel'

// Step 5 of each scale, written out so Tailwind can find them.
const swatches: Record<BadgeColor, string> = {
  red: 'bg-red-5',
  orange: 'bg-orange-5',
  yellow: 'bg-yellow-5',
  green: 'bg-green-5',
  sky: 'bg-sky-5',
  royal: 'bg-royal-5',
  gray: 'bg-gray-5',
}

type StylePanelProps = {
  // The item's key is the title; its display name is the badge.
  itemKey: string
  name: string
  color: BadgeColor
  emphasis: BadgeEmphasis
  onColor: (color: BadgeColor) => void
  onEmphasis: (emphasis: BadgeEmphasis) => void
  className?: string
}

// The right panel of a stage or status (backoffice.md §4): the badge preview edge to edge,
// then Emphasis and Color. Each pick shows in the preview in the same render; nothing is
// saved.
export function StylePanel({ itemKey, name, color, emphasis, onColor, onEmphasis, className }: StylePanelProps) {
  const sv = t.backoffice.stagesView

  return (
    <SidePanel title={itemKey} floating className={className}>
      <div className="grid h-20 place-items-center bg-gray-1">
        <Badge color={color} emphasis={emphasis}>
          {name}
        </Badge>
      </div>
      <section className="flex flex-col gap-3 p-4">
        <h3 className="text-heading-sm text-gray-9">{sv.emphasis}</h3>
        <div className="grid grid-cols-2 gap-2">
          {badgeEmphases.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={option === emphasis}
              onClick={() => onEmphasis(option)}
              className={cn(
                'grid h-12 place-items-center rounded-sm border bg-white outline-none focus-visible:ring-2 focus-visible:ring-sky-5',
                // DESIGN.md › Selección en un configurador: sky 5, 2 px.
                option === emphasis ? 'border-sky-5 ring-1 ring-sky-5' : 'border-gray-3 hover:bg-gray-1',
              )}
            >
              <Badge color={color} emphasis={option}>
                {sv.emphases[option]}
              </Badge>
            </button>
          ))}
        </div>
      </section>
      <section className="flex flex-col gap-3 p-4">
        <h3 className="text-heading-sm text-gray-9">{sv.color}</h3>
        <div className="flex gap-3">
          {badgeColors.map((option) => (
            <button
              key={option}
              type="button"
              aria-label={sv.colors[option]}
              aria-pressed={option === color}
              onClick={() => onColor(option)}
              className={cn(
                'size-7 rounded-badge outline-none focus-visible:ring-2 focus-visible:ring-sky-5',
                swatches[option],
                // The same ring on hover, in gray, for the colors not picked.
                option === color ? 'ring-2 ring-sky-5 ring-offset-2' : 'hover:ring-2 hover:ring-gray-4 hover:ring-offset-2',
              )}
            />
          ))}
        </div>
      </section>
    </SidePanel>
  )
}

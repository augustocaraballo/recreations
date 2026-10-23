import { CaretDownIcon, CaretRightIcon } from '@phosphor-icons/react'
import { stageKeys, stageParents, stateKeys } from '@/data/backoffice'
import { t } from '@/i18n'
import { badgeStyle } from '@/system/Badge'
import { cn } from '@/system/lib/utils'
import type { ItemKey, ItemStyle } from './index'

type StageTreeProps = {
  styles: Record<ItemKey, ItemStyle>
  selected: ItemKey | null
  expanded: ItemKey[]
  onSelect: (key: ItemKey) => void
  onToggle: (key: ItemKey) => void
}

// The list of stages, then the statuses, each under its subtitle (backoffice.md §4). Rows
// run full width up to the panel and show only the key, with a sample of the item's style at the
// end. A stage with substages has a chevron that expands and collapses it.
export function StageTree({ styles, selected, expanded, onSelect, onToggle }: StageTreeProps) {
  const groups = t.backoffice.stagesView.groups
  const visibleStages = stageKeys.filter((stage) => {
    const parent = stageParents[stage]
    return !parent || expanded.includes(parent)
  })

  const row = (key: ItemKey, indented = false) => {
    const isOpen = expanded.includes(key)
    const Chevron = isOpen ? CaretDownIcon : CaretRightIcon
    return (
      <li key={key}>
        <div
          onClick={() => onSelect(key)}
          className={cn(
            'flex h-8 cursor-default items-center gap-2 rounded-sm pr-4 text-body',
            indented ? 'pl-10' : 'pl-3',
            key === selected ? 'bg-sky-1 text-gray-9' : 'text-gray-8 hover:bg-gray-1',
          )}
        >
          <span className="grid size-4 shrink-0 place-items-center">
            {stageKeys.some((stage) => stageParents[stage] === key) && (
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={(event) => {
                  event.stopPropagation()
                  onToggle(key)
                }}
                className="grid size-4 place-items-center rounded-badge text-gray-5 outline-none focus-visible:ring-2 focus-visible:ring-sky-5"
              >
                <Chevron size={16} />
              </button>
            )}
          </span>
          <span className="min-w-0 flex-1 truncate">{key}</span>
          <StyleSample {...styles[key]} />
        </div>
      </li>
    )
  }

  return (
    // 8 px at the sides; the subtitles add 8 more, to line up with the view title.
    <div className="flex flex-col p-2">
      <h2 className="px-2 pt-1 pb-1 text-label text-gray-7">{groups.stages}</h2>
      <ul>{visibleStages.map((stage) => row(stage, Boolean(stageParents[stage])))}</ul>
      <h2 className="px-2 pt-4 pb-1 text-label text-gray-7">{groups.states}</h2>
      <ul>{stateKeys.map((state) => row(state))}</ul>
    </div>
  )
}

// A circle with "Aa" in the item's color and emphasis, like a round badge. The Aa is
// decorative, so it goes under the 13 px floor (DESIGN.md › Badges).
function StyleSample({ color, emphasis }: ItemStyle) {
  return (
    <span
      className={cn(
        'grid size-6 shrink-0 place-items-center rounded-full text-[11px] leading-none',
        badgeStyle(color, emphasis),
      )}
    >
      {t.backoffice.stagesView.styleSample}
    </span>
  )
}

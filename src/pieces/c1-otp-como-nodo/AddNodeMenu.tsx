import {
  ArrowsSplitIcon,
  BrowserIcon,
  FlowArrowIcon,
  LightningIcon,
  type Icon,
} from '@phosphor-icons/react'
import { t } from '@/i18n'
import { cn } from '@/system/lib/utils'

type NodeType = keyof typeof t.fleet.canvas.nodeTypes

// Start and End are not here: every flow has them, and they are only moved. Each icon
// takes its node's color; the decision's is turned as on the canvas (stem left, branches
// opening right).
const types: { key: NodeType; icon: Icon; iconClassName: string }[] = [
  { key: 'screen', icon: BrowserIcon, iconClassName: 'text-royal-5' },
  { key: 'flow', icon: FlowArrowIcon, iconClassName: 'text-royal-5' },
  { key: 'action', icon: LightningIcon, iconClassName: 'text-red-7' },
  { key: 'decision', icon: ArrowsSplitIcon, iconClassName: '-rotate-90 text-green-7' },
]

// The +'s popover: the node types (DESIGN.md › Popover / menú). Only Flow does something.
export function AddNodeMenu({ onAddFlow }: { onAddFlow: () => void }) {
  return (
    <ul className="flex w-40 flex-col">
      {types.map(({ key, icon: TypeIcon, iconClassName }) => (
        <li key={key}>
          <button
            type="button"
            onClick={key === 'flow' ? onAddFlow : undefined}
            className="flex h-8 w-full cursor-default items-center gap-2 rounded-sm px-2 text-body text-gray-8 outline-none hover:bg-gray-1 focus-visible:ring-2 focus-visible:ring-sky-5"
          >
            <TypeIcon size={16} className={cn('shrink-0', iconClassName)} />
            {t.fleet.canvas.nodeTypes[key]}
          </button>
        </li>
      ))}
    </ul>
  )
}

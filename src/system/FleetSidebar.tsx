import {
  BuildingsIcon,
  CaretDoubleLeftIcon,
  CaretDoubleRightIcon,
  CaretDownIcon,
  ClockCounterClockwiseIcon,
  InfoIcon,
  PencilRulerIcon,
  PlugsConnectedIcon,
  SquaresFourIcon,
  TestTubeIcon,
  UsersThreeIcon,
  type Icon,
} from '@phosphor-icons/react'
import { t } from '@/i18n'
import { SidebarLink, type SidebarItem } from '@/system/AppSidebar'
import { cn } from '@/system/lib/utils'

type FleetSidebarProps = {
  // Open: 232 px, with names; otherwise 56 px, icons only.
  open?: boolean
  account?: string
  space?: string
}

// Fleet's own sidebar (fleet.md §1.2); the Backoffice keeps AppSidebar. No title on top:
// first the account and space box, then Colapsar, a divider and the menu in one group,
// Componentes always active. Nothing opens.
export function FleetSidebar({ open = false, account = t.account.bank, space = t.fleet.space }: FleetSidebarProps) {
  const sidebar = t.fleet.sidebar
  const items: SidebarItem[] = [
    { key: 'components', label: sidebar.components, icon: SquaresFourIcon },
    { key: 'info', label: sidebar.info, icon: InfoIcon },
    { key: 'users', label: sidebar.users, icon: UsersThreeIcon },
    { key: 'apis', label: sidebar.apis, icon: PlugsConnectedIcon },
    { key: 'tests', label: sidebar.tests, icon: TestTubeIcon },
    { key: 'activity', label: sidebar.activity, icon: ClockCounterClockwiseIcon },
  ]
  const Toggle = open ? CaretDoubleLeftIcon : CaretDoubleRightIcon

  return (
    <aside className={cn('flex shrink-0 flex-col gap-2 bg-gray-2 p-3', open ? 'w-58' : 'w-14 items-center')}>
      {/* Two levels of one choice: the account, taller and white; the space inside it,
          lower and on gray 1. White box, radius 8, with a gray 4 border (a step darker than
          other boxes) and a gray 3 divider. */}
      <div className="flex flex-col overflow-hidden rounded-sm border border-gray-4 bg-white">
        <Level icon={BuildingsIcon} name={account} open={open} className="h-11 bg-white" />
        <Level icon={PencilRulerIcon} name={space} open={open} className="h-9 border-t border-gray-3 bg-gray-1" />
      </div>
      <button
        type="button"
        aria-label={open ? undefined : sidebar.expand}
        className={cn(
          'flex h-8 items-center justify-center gap-2 rounded-sm text-body text-gray-7 hover:bg-gray-3',
          !open && 'w-8',
        )}
      >
        <Toggle size={16} />
        {open && sidebar.collapse}
      </button>
      <div className="h-px self-stretch bg-gray-3" />
      <nav className="flex flex-col gap-1">
        {items.map((item) => (
          <SidebarLink key={item.key} item={item} active={item.key === 'components'} collapsed={!open} />
        ))}
      </nav>
    </aside>
  )
}

// One level of the box: icon, name and chevron; collapsed, the icon alone.
function Level({ icon: LevelIcon, name, open, className }: { icon: Icon; name: string; open: boolean; className: string }) {
  return (
    <button
      type="button"
      aria-label={open ? undefined : name}
      className={cn(
        'flex items-center gap-2 text-left text-body text-gray-9',
        open ? 'px-2' : 'w-8 justify-center',
        className,
      )}
    >
      <LevelIcon size={20} className="shrink-0 text-royal-5" />
      {open && (
        <>
          <span className="flex-1 truncate">{name}</span>
          <CaretDownIcon size={16} className="shrink-0 text-gray-7" />
        </>
      )}
    </button>
  )
}

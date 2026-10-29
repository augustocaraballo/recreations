import { CaretDoubleLeftIcon, CaretDoubleRightIcon, type Icon } from '@phosphor-icons/react'
import { Fragment, type ReactNode } from 'react'
import { cn } from '@/system/lib/utils'

export type SidebarItem = {
  key: string
  label: string
  icon: Icon
}

type AppSidebarProps = {
  title: string
  // Groups of items, split by a divider (e.g. the Settings section).
  groups: SidebarItem[][]
  activeKey: string
  // Closed: 56 px, icons only.
  collapsed?: boolean
  // Above the menu: Fleet's account and space selectors.
  selectors?: ReactNode
}

export function AppSidebar({ title, groups, activeKey, collapsed = false, selectors }: AppSidebarProps) {
  const Toggle = collapsed ? CaretDoubleRightIcon : CaretDoubleLeftIcon

  return (
    <aside className={cn('flex shrink-0 flex-col gap-2 bg-gray-2 p-3', collapsed ? 'w-14 items-center' : 'w-58')}>
      <div className="flex min-h-8 items-start justify-between gap-2">
        {!collapsed && <span className="pt-1.5 pl-2 text-heading-sm text-gray-9">{title}</span>}
        <button className="flex size-8 shrink-0 items-center justify-center rounded-sm text-gray-7 hover:bg-gray-3">
          <Toggle size={16} />
        </button>
      </div>
      {selectors}
      <nav className="flex flex-col gap-1">
        {groups.map((items, index) => (
          <Fragment key={index}>
            {index > 0 && <div className="my-1 h-px self-stretch bg-gray-3" />}
            {items.map((item) => (
              <SidebarLink key={item.key} item={item} active={item.key === activeKey} collapsed={collapsed} />
            ))}
          </Fragment>
        ))}
      </nav>
    </aside>
  )
}

// A menu item: 32 px, radius 8, 20 px icon. Active: white, gray 9 600 and a royal 5 icon.
// Also Fleet's sidebar's.
export function SidebarLink({ item, active, collapsed }: { item: SidebarItem; active: boolean; collapsed: boolean }) {
  const { label, icon: ItemIcon } = item
  return (
    <a
      className={cn(
        'flex h-8 items-center gap-2 rounded-sm text-body',
        collapsed ? 'w-8 justify-center' : 'px-2',
        active ? 'bg-white font-semibold text-gray-9' : 'text-gray-8 hover:bg-gray-3',
      )}
    >
      <ItemIcon size={20} className={active ? 'text-royal-5' : 'text-gray-7'} />
      {!collapsed && label}
    </a>
  )
}

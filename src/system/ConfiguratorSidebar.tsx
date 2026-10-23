import {
  ArticleIcon,
  ChartBarIcon,
  FilesIcon,
  FlowArrowIcon,
  LockKeyIcon,
  RowsIcon,
} from '@phosphor-icons/react'
import { t } from '@/i18n'
import { AppSidebar } from '@/system/AppSidebar'

export type ConfiguratorView = 'listView' | 'detailView' | 'stages' | 'permissions'

// The Backoffice sidebar in the configurator pieces, with the Settings section under a
// divider (backoffice.md §1). Collapsed in piece 17, open in 14 [RECREACIÓN].
export function ConfiguratorSidebar({ active, collapsed = true }: { active: ConfiguratorView; collapsed?: boolean }) {
  const sidebar = t.backoffice.sidebar

  return (
    <AppSidebar
      title={sidebar.title}
      activeKey={active}
      collapsed={collapsed}
      groups={[
        [
          { key: 'requests', label: sidebar.requests, icon: FilesIcon },
          { key: 'reports', label: sidebar.reports, icon: ChartBarIcon },
        ],
        [
          { key: 'listView', label: sidebar.listView, icon: RowsIcon },
          { key: 'detailView', label: sidebar.detailView, icon: ArticleIcon },
          { key: 'stages', label: sidebar.stages, icon: FlowArrowIcon },
          { key: 'permissions', label: sidebar.permissions, icon: LockKeyIcon },
        ],
      ]}
    />
  )
}

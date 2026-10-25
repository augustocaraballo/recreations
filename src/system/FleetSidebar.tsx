import {
  BuildingsIcon,
  ClockCounterClockwiseIcon,
  InfoIcon,
  PencilRulerIcon,
  PlugsConnectedIcon,
  SquaresFourIcon,
  TestTubeIcon,
  UsersThreeIcon,
} from '@phosphor-icons/react'
import { t } from '@/i18n'
import { AppSidebar } from '@/system/AppSidebar'

// Fleet's sidebar (fleet.md §1.2), collapsed. On top, the account (Buildings) and the UI
// space (PencilRuler), both royal, in one royal 1 box with a royal 3 border: two levels of the
// same choice. Then
// Componentes, always active inside a flow, and the Espacio section under a divider.
// Nothing opens.
export function FleetSidebar() {
  const sidebar = t.fleet.sidebar

  return (
    <AppSidebar
      title={t.fleet.space}
      activeKey="components"
      collapsed
      selectors={
        <div className="flex flex-col rounded-sm border border-royal-3 bg-royal-1">
          <button
            type="button"
            aria-label={t.account.bank}
            className="flex size-8 items-center justify-center rounded-sm hover:bg-royal-2"
          >
            <BuildingsIcon size={20} className="text-royal-5" />
          </button>
          <button
            type="button"
            aria-label={t.fleet.space}
            className="flex size-8 items-center justify-center rounded-sm hover:bg-royal-2"
          >
            <PencilRulerIcon size={20} className="text-royal-5" />
          </button>
        </div>
      }
      groups={[
        [{ key: 'components', label: sidebar.components, icon: SquaresFourIcon }],
        [
          { key: 'info', label: sidebar.info, icon: InfoIcon },
          { key: 'users', label: sidebar.users, icon: UsersThreeIcon },
          { key: 'apis', label: sidebar.apis, icon: PlugsConnectedIcon },
          { key: 'tests', label: sidebar.tests, icon: TestTubeIcon },
          { key: 'activity', label: sidebar.activity, icon: ClockCounterClockwiseIcon },
        ],
      ]}
    />
  )
}

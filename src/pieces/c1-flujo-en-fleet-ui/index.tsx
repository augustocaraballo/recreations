import { FlowArrowIcon, StackIcon } from '@phosphor-icons/react'
import { BankScope } from '@/bank/BankScope'
import { Scaled } from '@/bank/Scaled'
import { screens } from '@/bank/screens'
import { accountFlow } from '@/data/fleet'
import { t } from '@/i18n'
import { AppHeader } from '@/system/AppHeader'
import { AppShell } from '@/system/AppShell'
import { FlowCanvas } from '@/system/canvas/FlowCanvas'
import { FleetFooter } from '@/system/FleetFooter'
import { FleetSidebar } from '@/system/FleetSidebar'
import { SegmentedControl } from '@/system/SegmentedControl'
import { ViewHeader } from '@/system/ViewHeader'
import { screenSize } from '@/system/canvas/geometry'

// As tall as c3-backoffice-chile: both export at 1600 × 1040.
export const frame = { height: 676 }

// Video. The flow "Cuenta corriente para empresas" in Fleet's Design view (fleet.md
// §1–§4), nothing selected, zoomed in as far as the flow's height allows: at the start,
// Entrada by the left edge. The take drags the canvas, two or three times, until End,
// ScreenConfirmation and the rejection cable reaching End show. The view stops at the frame's bottom
// edge so the footer shows whole and the sheet is cut below.
export default function FlowInFleetUi() {
  const fleet = t.fleet

  return (
    <div className="flex flex-1 flex-col" style={{ height: frame.height - 32 }}>
      <AppShell
        header={<AppHeader logo={StackIcon} product={fleet.product} initials={t.account.initials} bank={t.account.bank} />}
        sidebar={<FleetSidebar />}
        mainClassName="flex flex-col p-0"
      >
        {/* A named component carries its type icon (DESIGN.md). */}
        <ViewHeader title={fleet.flowTitle} icon={FlowArrowIcon}>
          <SegmentedControl
            activeKey="design"
            options={[
              { key: 'settings', label: fleet.modes.settings },
              { key: 'design', label: fleet.modes.design },
            ]}
          />
        </ViewHeader>
        <FlowCanvas
          flow={accountFlow}
          renderScreen={(name) => {
            const Screen = screens[name]
            return (
              <BankScope bank="norte">
                <Scaled width={screenSize.width}>
                  <Screen />
                </Scaled>
              </BankScope>
            )
          }}
        />
        <FleetFooter />
      </AppShell>
    </div>
  )
}

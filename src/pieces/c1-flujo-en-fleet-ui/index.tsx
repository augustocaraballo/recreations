import { ArrowLeftIcon, FlowArrowIcon, StackIcon } from '@phosphor-icons/react'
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
import { screenSize } from '@/system/canvas/geometry'
import { Button } from '@/system/ui/button'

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
        <div className="flex shrink-0 items-center gap-3 border-b border-gray-3 px-4 py-3">
          <Button variant="secondary" className="w-8 px-0">
            <ArrowLeftIcon size={16} className="text-gray-7" />
          </Button>
          {/* A named component carries its type icon (DESIGN.md); royal 5 in the title. */}
          <h1 className="flex flex-1 items-center gap-2 text-heading-lg text-gray-9">
            <FlowArrowIcon size={20} className="shrink-0 text-royal-5" />
            {fleet.flowTitle}
          </h1>
          <SegmentedControl
            activeKey="design"
            options={[
              { key: 'settings', label: fleet.modes.settings },
              { key: 'design', label: fleet.modes.design },
            ]}
          />
        </div>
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

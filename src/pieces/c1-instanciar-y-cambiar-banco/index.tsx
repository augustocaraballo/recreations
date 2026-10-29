import { PuzzlePieceIcon, StackIcon } from '@phosphor-icons/react'
import { useState } from 'react'
import { BankScope } from '@/bank/BankScope'
import { Scaled } from '@/bank/Scaled'
import { screens } from '@/bank/screens'
import { banks } from '@/data/app-banco'
import { cuentasComponents, cuentasSpace, instancedAccount } from '@/data/fleet'
import { t } from '@/i18n'
import { AppHeader } from '@/system/AppHeader'
import { AppShell } from '@/system/AppShell'
import { ComponentList, thumbnailWidth } from '@/system/ComponentList'
import { FleetFooter } from '@/system/FleetFooter'
import { FleetSidebar } from '@/system/FleetSidebar'
import { SegmentedControl } from '@/system/SegmentedControl'
import { ViewHeader } from '@/system/ViewHeader'
import { SettingsTab } from './SettingsTab'
import { VariablesTab } from './VariablesTab'

export const frame = { height: 676 }

const bank = banks.cardinal.name

type Tab = 'settings' | 'design' | 'variables'

// Video, the case's opening piece. It starts where c1-modal-instanciar ends: the new
// instance on top of Squad Cuentas' list. Open its v1.0 (Configuración), go to Variables
// and pick Banco Cardinal as the mode: the table and the 8 screens change together. The
// sidebar stays collapsed: Variables needs the width.
export default function InstanciarYCambiarBanco() {
  const [opened, setOpened] = useState(false)
  const [tab, setTab] = useState<Tab>('settings')

  return (
    <div className="flex flex-1 flex-col" style={{ height: frame.height - 32 }}>
      <AppShell
        header={<AppHeader logo={StackIcon} product={t.fleet.product} initials={t.account.initials} bank={bank} />}
        sidebar={<FleetSidebar account={bank} space={cuentasSpace} />}
        mainClassName={opened ? 'flex flex-col p-0' : 'flex flex-col'}
      >
        {opened ? (
          <>
            <ViewHeader compact title={t.fleet.flowTitle} icon={PuzzlePieceIcon}>
              <SegmentedControl
                compact
                activeKey={tab}
                // Diseño is drawn only: the canvas is not built here.
                onChange={(key) => key !== 'design' && setTab(key as Tab)}
                options={[
                  { key: 'settings', label: t.fleet.modes.settings },
                  { key: 'design', label: t.fleet.modes.design },
                  { key: 'variables', label: t.fleet.flowView.variablesTab },
                ]}
              />
            </ViewHeader>
            <div className="flex min-h-0 flex-1 flex-col">
              {tab === 'settings' ? <SettingsTab /> : <VariablesTab />}
            </div>
            <FleetFooter />
          </>
        ) : (
          <ComponentList
            components={[instancedAccount, ...cuentasComponents]}
            onOpenVersion={(id, version) => id === instancedAccount.id && version === 'v1.0' && setOpened(true)}
            renderScreen={(name, screenBank) => {
              const Screen = screens[name]
              return (
                <BankScope bank={screenBank}>
                  <Scaled width={thumbnailWidth}>
                    <Screen />
                  </Scaled>
                </BankScope>
              )
            }}
          />
        )}
      </AppShell>
    </div>
  )
}

import { StackIcon } from '@phosphor-icons/react'
import { useCallback, useState } from 'react'
import { BankScope } from '@/bank/BankScope'
import { Scaled } from '@/bank/Scaled'
import { screens } from '@/bank/screens'
import { banks } from '@/data/app-banco'
import { cuentasComponents, cuentasSpace, instancedAccount } from '@/data/fleet'
import { t } from '@/i18n'
import { AppHeader } from '@/system/AppHeader'
import { AppShell } from '@/system/AppShell'
import { ComponentList, thumbnailWidth } from '@/system/ComponentList'
import { FleetSidebar } from '@/system/FleetSidebar'
import { CreateComponentModal } from './CreateComponentModal'

export const frame = { height: 676 }

const bank = banks.cardinal.name

// Video. Squad Cuentas, in Banco Cardinal, opens Crear componente, instances Squad
// Onboarding's "Cuenta corriente para empresas" at v2.0 after reading its notes, and the
// instance lands on top of its list, still with Norte's values.
export default function ModalInstanciar() {
  const [open, setOpen] = useState(false)
  // Each open mounts a fresh modal, back at the first step.
  const [opens, setOpens] = useState(0)
  const [instanced, setInstanced] = useState(false)

  const onDone = useCallback(() => {
    setOpen(false)
    setInstanced(true)
  }, [])

  return (
    <div className="flex flex-1 flex-col" style={{ height: frame.height - 32 }}>
      <AppShell
        header={<AppHeader logo={StackIcon} product={t.fleet.product} initials={t.account.initials} bank={bank} />}
        sidebar={<FleetSidebar open account={bank} space={cuentasSpace} />}
        mainClassName="flex flex-col"
      >
        <ComponentList
          components={instanced ? [instancedAccount, ...cuentasComponents] : cuentasComponents}
          onCreate={() => {
            setOpens(opens + 1)
            setOpen(true)
          }}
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
      </AppShell>
      <CreateComponentModal key={opens} open={open} onClose={() => setOpen(false)} onDone={onDone} />
    </div>
  )
}

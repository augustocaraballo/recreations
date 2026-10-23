import { PlusIcon, TrayIcon } from '@phosphor-icons/react'
import { useState } from 'react'
import { requests, type TabApi, type TabType } from '@/data/backoffice'
import { t } from '@/i18n'
import { AppHeader } from '@/system/AppHeader'
import { AppShell } from '@/system/AppShell'
import { ConfiguratorSidebar } from '@/system/ConfiguratorSidebar'
import { Tab } from '@/system/Tab'
import { Button } from '@/system/ui/button'
import { DetailHeader } from './DetailHeader'
import { OverviewCard } from './OverviewCard'
import { TabsModal } from './TabsModal'

export const frame = { height: 546 }

export type DetailTab = { id: number; name: string; type: TabType; api: TabApi | null }

const request = requests.find((r) => r.requestId === 'a41f-90c2')!

// Configuración › Detalle at ×1, like pieces 14 and 17. The + opens the tabs modal; Save
// appends the new tabs to the right, and the active one stays Información general.
export default function DetailTabs() {
  const bo = t.backoffice
  const [tabs, setTabs] = useState<DetailTab[]>([
    { id: 0, name: bo.detail.overview, type: 'custom', api: null },
  ])
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <AppShell
      header={
        <AppHeader logo={TrayIcon} product={bo.product} initials={t.account.initials} bank={t.account.bank} />
      }
      sidebar={<ConfiguratorSidebar active="detailView" collapsed={false} />}
    >
      <DetailHeader request={request} />
      <div className="mt-6 flex items-center gap-4 border-b border-gray-3">
        {tabs.map((tab, index) => (
          <Tab key={tab.id} label={tab.name} active={index === 0} />
        ))}
        {/* 24 px, centered in the 40 px row: 8 px of air above the gray line. */}
        <Button variant="secondary" className="size-6 px-0" onClick={() => setModalOpen(true)}>
          <PlusIcon size={16} className="text-gray-7" />
        </Button>
      </div>
      <OverviewCard request={request} className="mt-6" />
      <TabsModal
        open={modalOpen}
        tabs={tabs}
        onClose={() => setModalOpen(false)}
        onSave={(saved) => {
          setTabs(saved)
          setModalOpen(false)
        }}
      />
    </AppShell>
  )
}

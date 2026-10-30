import { BrowserIcon, StackIcon } from '@phosphor-icons/react'
import { useState } from 'react'
import { registerTree, type TreeNode } from '@/data/fleet'
import { t } from '@/i18n'
import { AppHeader } from '@/system/AppHeader'
import { AppShell } from '@/system/AppShell'
import { VersionBadge } from '@/system/ComponentList'
import { FleetFooter } from '@/system/FleetFooter'
import { FleetSidebar } from '@/system/FleetSidebar'
import { SegmentedControl } from '@/system/SegmentedControl'
import { ViewHeader } from '@/system/ViewHeader'
import { ComponentViewer } from './ComponentViewer'
import { NodePanel } from './NodePanel'
import { NodeIcon, NodeTree } from './NodeTree'

// pieces/c1-arbol-espejo-de-layers.md
export const frame = { height: 676 }

// The Design tab of a component (ScreenRegister, opened from v1.4): the node tree, the
// viewer and the properties panel share one selection. Clicking a row moves the outline
// and changes the panel in the same render; hovering a row marks its node in the viewer.
export default function ArbolEspejoDeLayers() {
  const [selected, setSelected] = useState<TreeNode>(registerTree)
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  return (
    <div className="flex flex-1 flex-col" style={{ height: frame.height - 32 }}>
      <AppShell
        header={<AppHeader logo={StackIcon} product={t.fleet.product} initials={t.account.initials} bank={t.account.bank} />}
        sidebar={<FleetSidebar />}
        mainClassName="flex flex-col p-0"
      >
        <ViewHeader title={registerTree.name} icon={BrowserIcon} badge={<VersionBadge number="v1.4" />}>
          <SegmentedControl
            activeKey="design"
            options={[
              { key: 'settings', label: t.fleet.modes.settings },
              { key: 'design', label: t.fleet.modes.design },
            ]}
          />
        </ViewHeader>
        <div className="flex min-h-0 flex-1">
          <NodeTree root={registerTree} selectedId={selected.id} onSelect={setSelected} onHover={setHoveredId} />
          <ComponentViewer root={registerTree} selectedId={selected.id} hoveredId={hoveredId} />
          <NodePanel node={selected} icon={<NodeIcon node={selected} size={20} />} />
        </div>
        <FleetFooter />
      </AppShell>
    </div>
  )
}

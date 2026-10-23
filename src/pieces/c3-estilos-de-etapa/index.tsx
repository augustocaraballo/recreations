import { TrayIcon } from '@phosphor-icons/react'
import { useState } from 'react'
import { stageStyles, stateStyles, type StageKey, type StateKey } from '@/data/backoffice'
import { t } from '@/i18n'
import { AppHeader } from '@/system/AppHeader'
import { AppShell } from '@/system/AppShell'
import type { BadgeColor, BadgeEmphasis } from '@/system/Badge'
import { ConfiguratorSidebar } from '@/system/ConfiguratorSidebar'
import { SegmentedControl } from '@/system/SegmentedControl'
import { Button } from '@/system/ui/button'
import { StageTree } from './StageTree'
import { StylePanel } from './StylePanel'

export const frame = { height: 559 }

export type ItemKey = StageKey | StateKey
export type ItemStyle = { color: BadgeColor; emphasis: BadgeEmphasis }

// Etapas y estados › Diseño at ×1, like piece 17. It opens with nothing selected and
// Registro expanded; the first click brings in the panel. One `styles` record drives the
// panel and the sample at the end of each row, so a pick changes both in the same render.
// The panel sits beside the list, not over it, so the list narrows as it opens.
export default function StageStyles() {
  const bo = t.backoffice
  const sv = bo.stagesView
  const [styles, setStyles] = useState<Record<ItemKey, ItemStyle>>({ ...stageStyles, ...stateStyles })
  const [selected, setSelected] = useState<ItemKey | null>(null)
  const [expanded, setExpanded] = useState<ItemKey[]>(['registro'])
  const names: Record<ItemKey, string> = { ...bo.stages, ...bo.states }
  const setStyle = (key: ItemKey, change: Partial<ItemStyle>) =>
    setStyles((current) => ({ ...current, [key]: { ...current[key], ...change } }))

  return (
    <AppShell
      header={
        <AppHeader logo={TrayIcon} product={bo.product} initials={t.account.initials} bank={t.account.bank} />
      }
      sidebar={<ConfiguratorSidebar active="stages" collapsed={false} />}
      mainClassName="flex flex-col p-0"
    >
      <div className="flex shrink-0 items-center gap-2 border-b border-gray-3 px-4 py-3">
        <h1 className="flex-1 text-heading-lg text-gray-9">{bo.sidebar.stages}</h1>
        <SegmentedControl
          activeKey="style"
          options={[
            { key: 'setup', label: sv.modes.setup },
            { key: 'style', label: sv.modes.style },
          ]}
        />
        <Button>{sv.save}</Button>
      </div>
      <div className="flex flex-1">
        <div className="min-w-0 flex-1">
          <StageTree
            styles={styles}
            selected={selected}
            expanded={expanded}
            onSelect={setSelected}
            onToggle={(key) =>
              setExpanded((open) => (open.includes(key) ? open.filter((k) => k !== key) : [...open, key]))
            }
          />
        </div>
        {selected && (
          // The slot grows from 0 (theme.css › panel-open) and the panel rides its left
          // edge, so it slides in as the list narrows; main clips what is still outside.
          <div className="flex w-84 shrink-0 p-2 motion-safe:animate-panel-open">
            <StylePanel
              itemKey={selected}
              name={names[selected]}
              color={styles[selected].color}
              emphasis={styles[selected].emphasis}
              onColor={(color) => setStyle(selected, { color })}
              onEmphasis={(emphasis) => setStyle(selected, { emphasis })}
              className="shrink-0 ease-out motion-safe:animate-in motion-safe:duration-250 motion-safe:fade-in-50"
            />
          </div>
        )}
      </div>
    </AppShell>
  )
}

import {
  ArticleIcon,
  ChartBarIcon,
  FilesIcon,
  FlowArrowIcon,
  LockKeyIcon,
  PlusIcon,
  RowsIcon,
  TrayIcon,
} from '@phosphor-icons/react'
import { useLayoutEffect, useRef, useState } from 'react'
import { applicantColumn, listColumnIds, listColumnKeys, type ListColumnId } from '@/data/backoffice'
import { t } from '@/i18n'
import { AppHeader } from '@/system/AppHeader'
import { AppShell } from '@/system/AppShell'
import { AppSidebar } from '@/system/AppSidebar'
import { ColumnPanel } from '@/system/ColumnPanel'
import { FilterButton } from '@/system/FilterButton'
import { Table, TableCell, TableHead, TableRow, TwoLineCell } from '@/system/Table'
import { Button } from '@/system/ui/button'
import { LeftPanel } from './LeftPanel'

export const frame = { height: 672 }

// Configuración › Listado with its three panels. One `order` drives both the left list
// and the table, so a drop changes them in the same render. Only the Solicitante column
// has a right panel (the one from piece 16); its X is drawn and does nothing. The panel
// floats over main [RECREACIÓN], so main keeps its width when it opens.
export default function ThreePanels() {
  const bo = t.backoffice
  const [order, setOrder] = useState<ListColumnId[]>([...listColumnIds])
  const [selected, setSelected] = useState<ListColumnId | null>(null)

  return (
    <AppShell
      header={
        <AppHeader logo={TrayIcon} product={bo.product} initials={t.account.initials} bank={t.account.bank} />
      }
      sidebar={
        <AppSidebar
          title={bo.sidebar.title}
          activeKey="listView"
          collapsed
          groups={[
            [
              { key: 'requests', label: bo.sidebar.requests, icon: FilesIcon },
              { key: 'reports', label: bo.sidebar.reports, icon: ChartBarIcon },
            ],
            [
              { key: 'listView', label: bo.sidebar.listView, icon: RowsIcon },
              { key: 'detailView', label: bo.sidebar.detailView, icon: ArticleIcon },
              { key: 'stages', label: bo.sidebar.stages, icon: FlowArrowIcon },
              { key: 'permissions', label: bo.sidebar.permissions, icon: LockKeyIcon },
            ],
          ]}
        />
      }
      leftPanel={
        <LeftPanel
          order={order}
          selected={selected}
          onReorder={setOrder}
          onSelect={(column) => column === 'applicant' && setSelected(column)}
        />
      }
      rightPanel={
        selected && (
          <ColumnPanel
            title={bo.list.columns.applicant}
            column={applicantColumn}
            defaultExpanded={[]}
            className="absolute top-2 right-2 bottom-2 overflow-hidden rounded-md border shadow-lg ease-out motion-safe:animate-in motion-safe:duration-250 motion-safe:fade-in-50 motion-safe:slide-in-from-right"
          />
        )
      }
    >
      <Preview order={order} selected={selected} />
    </AppShell>
  )
}

type PreviewProps = {
  order: ListColumnId[]
  selected: ListColumnId | null
}

// The table as a preview: filters on one line, then one row with the key of each data
// field (not the executive's data, backoffice.md §3). Both are clipped by main.
function Preview({ order, selected }: PreviewProps) {
  const list = t.backoffice.list
  const tableRef = useRef<HTMLDivElement>(null)
  const [outline, setOutline] = useState<{ left: number; width: number; height: number } | null>(null)

  // Measured before paint, so the outline lands in the same frame as the change.
  useLayoutEffect(() => {
    const head = selected && tableRef.current?.querySelector<HTMLElement>(`th[data-column="${selected}"]`)
    setOutline(
      head ? { left: head.offsetLeft, width: head.offsetWidth, height: tableRef.current!.offsetHeight } : null,
    )
  }, [order, selected])

  return (
    <>
      <div className="flex gap-2">
        <FilterButton label={list.filters.requestId} />
        <FilterButton label={list.filters.business} />
        <FilterButton label={list.filters.createdAt} />
        <FilterButton label={list.filters.stage} />
        <FilterButton label={list.filters.state} />
        <Button variant="secondary" className="w-8 px-0">
          <PlusIcon size={16} className="text-gray-7" />
        </Button>
      </div>

      <div className="mt-6 flex justify-end">
        <Button variant="secondary">
          <PlusIcon size={16} className="text-gray-7" />
          {t.backoffice.configurator.addColumn}
        </Button>
      </div>

      <div ref={tableRef} className="relative mt-3 w-max min-w-full">
        <Table>
          <thead>
            <tr>
              {order.map((column) => (
                // The last column takes the spare width, so the others keep theirs and the
                // outline stays clear of the floating panel.
                <TableHead key={column} data-column={column} className="last:w-full">
                  {list.columns[column]}
                </TableHead>
              ))}
            </tr>
          </thead>
          <tbody>
            <TableRow twoLine>
              {order.map((column) => {
                const [first, second] = listColumnKeys[column]
                return (
                  <TableCell key={column}>
                    {second ? <TwoLineCell primary={first} secondary={second} /> : first}
                  </TableCell>
                )
              })}
            </TableRow>
          </tbody>
        </Table>
        {outline && (
          <div
            className="pointer-events-none absolute top-0 border-2 border-sky-5"
            style={{ left: outline.left, width: outline.width, height: outline.height }}
          />
        )}
      </div>
    </>
  )
}

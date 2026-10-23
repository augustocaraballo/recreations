import { ChartBarIcon, FilesIcon, TrayIcon } from '@phosphor-icons/react'
import { enUS, es } from 'react-day-picker/locale'
import { requests, stageStyles, stateStyles } from '@/data/backoffice'
import { lang, t } from '@/i18n'
import { AppHeader } from '@/system/AppHeader'
import { AppShell } from '@/system/AppShell'
import { AppSidebar } from '@/system/AppSidebar'
import { Badge } from '@/system/Badge'
import { DateRangePanel } from '@/system/DateRangePanel'
import { FilterButton } from '@/system/FilterButton'
import { Table, TableCell, TableHead, TableRow, TwoLineCell } from '@/system/Table'
import { Button } from '@/system/ui/button'
import { Popover, PopoverContent, PopoverTrigger } from '@/system/ui/popover'

export const frame = { height: 676 }

export default function BackofficeChile() {
  const bo = t.backoffice
  const list = bo.list

  return (
    <AppShell
      header={
        <AppHeader logo={TrayIcon} product={bo.product} initials={t.account.initials} bank={t.account.bank} />
      }
      sidebar={
        <AppSidebar
          title={bo.sidebar.title}
          activeKey="requests"
          groups={[
            [
              { key: 'requests', label: bo.sidebar.requests, icon: FilesIcon },
              { key: 'reports', label: bo.sidebar.reports, icon: ChartBarIcon },
            ],
          ]}
        />
      }
    >
      <h1 className="text-heading-lg text-gray-9">{list.title}</h1>

      <div className="mt-4 flex flex-wrap gap-2">
        <FilterButton label={list.filters.requestId} />
        <FilterButton label={list.filters.business} />
        <Popover open modal={false}>
          <PopoverTrigger asChild>
            <FilterButton label={list.filters.createdAt} value={list.createdAtValue} />
          </PopoverTrigger>
          <PopoverContent onOpenAutoFocus={(event) => event.preventDefault()}>
            <DateRangePanel
              shortcuts={list.shortcuts}
              month={new Date(2025, 2, 1)}
              range={{ from: new Date(2025, 2, 4), to: new Date(2025, 2, 15) }}
              locale={lang === 'en' ? enUS : es}
            />
          </PopoverContent>
        </Popover>
        <FilterButton label={list.filters.stage} />
        <FilterButton label={list.filters.state} />
        <Button>{list.apply}</Button>
      </div>

      <p className="mt-6 text-body text-gray-6">{list.total}</p>

      <Table className="mt-3">
        <thead>
          <tr>
            <TableHead>{list.columns.requestId}</TableHead>
            <TableHead>{list.columns.applicant}</TableHead>
            <TableHead>{list.columns.product}</TableHead>
            <TableHead>{list.columns.stage}</TableHead>
            <TableHead>{list.columns.state}</TableHead>
          </tr>
        </thead>
        <tbody>
          {requests.slice(0, 5).map((request) => {
            const [first, ...rest] = request.product
            const stage = stageStyles[request.stage]
            const state = stateStyles[request.state]
            return (
              <TableRow key={request.requestId} twoLine>
                <TableCell>{request.requestId}</TableCell>
                <TableCell>
                  <TwoLineCell primary={request.applicantName} secondary={request.applicantDocument} />
                </TableCell>
                <TableCell>
                  {bo.products[first]}
                  {rest.length > 0 && ` +${rest.length}`}
                </TableCell>
                <TableCell>
                  <Badge color={stage.color} emphasis={stage.emphasis}>
                    {bo.stages[request.stage]}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge color={state.color} emphasis={state.emphasis}>
                    {bo.states[request.state]}
                  </Badge>
                </TableCell>
              </TableRow>
            )
          })}
        </tbody>
      </Table>
    </AppShell>
  )
}

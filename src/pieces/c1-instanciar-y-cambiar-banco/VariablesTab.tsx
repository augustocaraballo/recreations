import {
  CaretDownIcon,
  DesktopIcon,
  DeviceMobileIcon,
  DeviceTabletIcon,
  GridFourIcon,
  SquareIcon,
} from '@phosphor-icons/react'
import { Fragment, useState, type ReactNode } from 'react'
import { BankScope } from '@/bank/BankScope'
import { Scaled } from '@/bank/Scaled'
import { screens, type ScreenName } from '@/bank/screens'
import { banks, type BankId } from '@/data/app-banco'
import { styleGroups, type StyleVariable } from '@/data/fleet'
import { t } from '@/i18n'
import { cn } from '@/system/lib/utils'
import { SegmentedControl } from '@/system/SegmentedControl'
import { Table, TableCell, TableHead, TableRow } from '@/system/Table'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/system/ui/select'

// The app's 8 screens (app-banco.md §4), in flow order.
const galleryScreens: ScreenName[] = [
  'ScreenRegister',
  'ScreenOtp',
  'ModalOtpError',
  'ScreenEvaluation',
  'ModalEvaluationError',
  'ScreenOffer',
  'ScreenDocuments',
  'ScreenConfirmation',
]

// Three white panels edge to edge (round 1): groups 176, table 436 and the gallery with the
// rest (308). In the gallery, 12 px of padding and 8 between columns leave 138 px per
// screen, the width of the longest name in caption ("ModalEvaluationError").
const tableWidth = 436
const thumbnail = 138

// Fixed columns, so nothing moves when the mode changes. Value and default fit the longest
// value of any mode ("Source Serif 4", 105 px) plus 24 px of padding; the name takes the
// rest of the 435 px inside the border (its longest, "body1/fontFamily", needs 156).
const valueColumn = 132
const nameColumn = tableWidth - 1 - 2 * valueColumn

const collection = 'styles'
type Mode = 'default' | BankId

// Variables (pieces/c1-instanciar-y-cambiar-banco.md, round 1), a mirror of Figma's
// variables window, in 13 px text. The mode is the one thing that works: a bank mode
// changes the values and the gallery's bank in the same render. Default is listed but
// changes nothing (not built). Nothing scrolls: what doesn't fit is cut by the footer.
export function VariablesTab() {
  const variables = t.fleet.flowView.variables
  const [mode, setMode] = useState<Mode>('norte')
  const [bank, setBank] = useState<BankId>('norte')

  return (
    <div className="flex min-h-0 flex-1 overflow-hidden">
      <div className="flex w-44 shrink-0 flex-col border-r border-gray-3">
        <div className="flex flex-col gap-3 border-b border-gray-3 p-3">
          <Field label={variables.collection}>
            <Select defaultValue={collection}>
              <SelectTrigger className="text-caption">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="text-caption">
                <SelectItem value={collection}>{collection}</SelectItem>
              </SelectContent>
            </Select>
          </Field>
          <Field label={variables.mode}>
            <Select
              value={mode}
              onValueChange={(value: Mode) => {
                setMode(value)
                if (value !== 'default') setBank(value)
              }}
            >
              <SelectTrigger className="text-caption">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="text-caption">
                <SelectItem value="default">{variables.defaultMode}</SelectItem>
                <SelectItem value="norte">{banks.norte.name}</SelectItem>
                <SelectItem value="cardinal">{banks.cardinal.name}</SelectItem>
              </SelectContent>
            </Select>
          </Field>
        </div>
        <GroupNav />
      </div>
      <VariablesTable bank={bank} />
      <Gallery bank={bank} />
    </div>
  )
}

// The label in caption semibold (label) gray 7 above the field.
function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-label text-gray-7">{label}</span>
      {children}
    </div>
  )
}

// The groups, loose like Figma's sidebar (DESIGN.md › Lista de ítems, árbol): 32 px rows
// with a chevron column every row keeps, subgroups indented 28 px. Todas is active, on
// sky 1. Drawn only.
function GroupNav() {
  type Row = { label: string; depth: 0 | 1; open?: boolean; active?: boolean }
  const rows: Row[] = [{ label: t.fleet.flowView.variables.all, depth: 0, active: true }]
  for (const group of styleGroups) {
    const [name, sub] = group.path
    if (!rows.some((row) => row.label === name)) rows.push({ label: name, depth: 0, open: sub !== undefined })
    if (sub) rows.push({ label: sub, depth: 1 })
  }

  return (
    <div className="flex flex-col p-2">
      {rows.map((row) => (
        <div
          key={row.label}
          className={cn(
            'flex h-8 items-center gap-1 rounded-sm pr-3 pl-2 text-caption',
            row.active ? 'bg-sky-1 text-gray-9' : 'text-gray-8 hover:bg-gray-1',
          )}
        >
          <span className={cn('flex w-4 shrink-0', row.depth && 'ml-7')}>
            {row.open && <CaretDownIcon size={16} className="text-gray-5" />}
          </span>
          {row.label}
        </div>
      ))}
    </div>
  )
}

// Like Figma's: a header in caption gray 6 with no fill; each group as a row with air
// above it, its path in gray 6 and the last level in gray 9 semibold; the variables
// indented, by the name inside the group, in 32 px rows with no lines between them. The
// default value is the reference from Figma: its hex in gray 5 beside the swatch in its
// color; the value is the one the team could edit, in gray 9. Unchanged, they match.
function VariablesTable({ bank }: { bank: BankId }) {
  const columns = t.fleet.flowView.variables.columns

  return (
    <div className="shrink-0 overflow-hidden border-r border-gray-3" style={{ width: tableWidth }}>
      <Table className="table-fixed">
        <colgroup>
          <col style={{ width: nameColumn }} />
          <col style={{ width: valueColumn }} />
          <col style={{ width: valueColumn }} />
        </colgroup>
        <thead>
          <tr>
            <TableHead className="h-8 bg-transparent pl-4 text-caption text-gray-6">{columns.name}</TableHead>
            <TableHead className="h-8 bg-transparent text-caption text-gray-6">{columns.value}</TableHead>
            <TableHead className="h-8 bg-transparent text-caption text-gray-6">{columns.defaultValue}</TableHead>
          </tr>
        </thead>
        <tbody>
          {styleGroups.map((group) => {
            const last = group.path[group.path.length - 1]
            const parents = group.path.slice(0, -1)
            return (
              <Fragment key={group.path.join('/')}>
                <TableRow className="h-10 border-0 hover:bg-transparent">
                  <TableCell colSpan={3} className="pb-1.5 pl-4 align-bottom text-caption text-gray-6">
                    {parents.map((part) => `${part} / `)}
                    <span className="font-semibold text-gray-9">{last}</span>
                  </TableCell>
                </TableRow>
                {group.variables.map((variable) => (
                  <TableRow key={variable.name} className="h-8 border-0">
                    <TableCell className="pl-8 text-caption">{variable.name}</TableCell>
                    <TableCell className="text-caption text-gray-9">
                      <Value variable={variable} bank={bank} />
                    </TableCell>
                    <TableCell className="text-caption text-gray-5">
                      <Value variable={variable} bank={bank} />
                    </TableCell>
                  </TableRow>
                ))}
              </Fragment>
            )
          })}
        </tbody>
      </Table>
    </div>
  )
}

// Colors with their 16 px swatch beside the hex; fonts by name; radii in px.
function Value({ variable, bank }: { variable: StyleVariable; bank: BankId }) {
  if (variable.kind === 'radius') return `${variable.values[bank]} px`
  if (variable.kind === 'font') return variable.values[bank]
  return (
    <span className="flex items-center gap-1.5">
      <span className="size-4 shrink-0 rounded-badge border border-gray-3" style={{ background: variable.values[bank] }} />
      {variable.values[bank]}
    </span>
  )
}

// Device and size on top (desktop and several per row; neither is used), then the 8
// screens in two columns, each with its component name above it in caption gray 8.
function Gallery({ bank }: { bank: BankId }) {
  const variables = t.fleet.flowView.variables

  return (
    <div className="flex min-w-0 flex-1 flex-col gap-3 overflow-hidden p-3">
      <div className="flex shrink-0 gap-2">
        <SegmentedControl
          compact
          activeKey="desktop"
          options={[
            { key: 'desktop', label: variables.devices.desktop, icon: DesktopIcon },
            { key: 'tablet', label: variables.devices.tablet, icon: DeviceTabletIcon },
            { key: 'mobile', label: variables.devices.mobile, icon: DeviceMobileIcon },
          ]}
        />
        <SegmentedControl
          compact
          activeKey="small"
          options={[
            { key: 'small', label: variables.sizes.small, icon: GridFourIcon },
            { key: 'large', label: variables.sizes.large, icon: SquareIcon },
          ]}
        />
      </div>
      <div className="grid grid-cols-2 gap-x-2 gap-y-3">
        {galleryScreens.map((name) => {
          const Screen = screens[name]
          return (
            <div key={name} className="flex min-w-0 flex-col gap-1">
              <span className="truncate text-caption text-gray-8">{name}</span>
              {/* The border is drawn over the screen, so it takes no width. */}
              <div className="relative overflow-hidden rounded-[6px]">
                <BankScope bank={bank}>
                  <Scaled width={thumbnail}>
                    <Screen />
                  </Scaled>
                </BankScope>
                <span className="pointer-events-none absolute inset-0 rounded-[6px] border border-gray-3" />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

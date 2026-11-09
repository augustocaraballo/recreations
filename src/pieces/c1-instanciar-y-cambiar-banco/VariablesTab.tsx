import {
  DesktopIcon,
  DeviceMobileIcon,
  DeviceTabletIcon,
  GridFourIcon,
  SquareIcon,
} from '@phosphor-icons/react'
import { useState } from 'react'
import { BankScope } from '@/bank/BankScope'
import { Scaled } from '@/bank/Scaled'
import { screens, type ScreenName } from '@/bank/screens'
import { banks, type BankId } from '@/data/app-banco'
import { styleGroups, type StyleVariable } from '@/data/fleet'
import { t } from '@/i18n'
import { SegmentedControl } from '@/system/SegmentedControl'
import { GroupNav, VariablesField, VariablesTable, type GroupNavRow, type VariableGroup } from '@/system/VariablesPanel'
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
          <VariablesField label={variables.collection}>
            <Select defaultValue={collection}>
              <SelectTrigger className="text-caption">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="text-caption">
                <SelectItem value={collection}>{collection}</SelectItem>
              </SelectContent>
            </Select>
          </VariablesField>
          <VariablesField label={variables.mode}>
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
          </VariablesField>
        </div>
        <GroupNav rows={groupRows()} />
      </div>
      <StylesTable bank={bank} />
      <Gallery bank={bank} />
    </div>
  )
}

// The groups as rows for GroupNav: Todas active, then each group and its subgroups.
function groupRows(): GroupNavRow[] {
  const rows: GroupNavRow[] = [{ label: t.fleet.flowView.variables.all, depth: 0, active: true }]
  for (const group of styleGroups) {
    const [name, sub] = group.path
    if (!rows.some((row) => row.label === name)) rows.push({ label: name, depth: 0, open: sub !== undefined })
    if (sub) rows.push({ label: sub, depth: 1 })
  }
  return rows
}

// The styles table: the value cells show the bank's value with its swatch, font or px.
function StylesTable({ bank }: { bank: BankId }) {
  const groups: VariableGroup[] = styleGroups.map((group) => ({
    path: group.path,
    rows: group.variables.map((variable) => ({
      name: variable.name,
      value: <Value variable={variable} bank={bank} />,
      defaultValue: <Value variable={variable} bank={bank} />,
    })),
  }))
  return (
    <VariablesTable
      groups={groups}
      columns={[nameColumn, valueColumn, valueColumn]}
      className="border-r border-gray-3"
      style={{ width: tableWidth }}
    />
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

import { CaretDownIcon } from '@phosphor-icons/react'
import { Fragment, type CSSProperties, type ReactNode } from 'react'
import { t } from '@/i18n'
import { cn } from '@/system/lib/utils'
import { Table, TableCell, TableHead, TableRow } from '@/system/Table'

// Fleet's Variables tab, a mirror of Figma's variables window, in 13 px text. Shared by
// c1-instanciar-y-cambiar-banco (the `styles` collection) and c1-espejo-de-variables
// (`data`). Each piece decides the widths, the groups and what a value looks like.

// The label in caption semibold (label) gray 7 above the field.
export function VariablesField({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-label text-gray-7">{label}</span>
      {children}
    </div>
  )
}

export type GroupNavRow = { label: string; depth: 0 | 1 | 2; open?: boolean; active?: boolean }

// The groups, loose like Figma's sidebar (DESIGN.md › Lista de ítems, árbol): 32 px rows
// with a chevron column every row keeps, each level indented 28 px. The active one is on
// sky 1. Drawn only.
export function GroupNav({ rows }: { rows: GroupNavRow[] }) {
  return (
    <div className="flex flex-col p-2">
      {rows.map((row) => (
        <div
          key={`${row.depth}-${row.label}`}
          className={cn(
            'flex h-8 items-center gap-1 rounded-sm pr-3 pl-2 text-caption',
            row.active ? 'bg-sky-1 text-gray-9' : 'text-gray-8 hover:bg-gray-1',
          )}
        >
          <span className={cn('flex w-4 shrink-0', row.depth === 1 && 'ml-7', row.depth === 2 && 'ml-14')}>
            {row.open && <CaretDownIcon size={16} className="text-gray-5" />}
          </span>
          {row.label}
        </div>
      ))}
    </div>
  )
}

export type VariableRow = { name: string; value: ReactNode; defaultValue: ReactNode; highlight?: boolean }
export type VariableGroup = { path: string[]; rows: VariableRow[] }

type VariablesTableProps = {
  groups: VariableGroup[]
  // Name, value and default value, in px. Fixed, so nothing moves when the mode changes.
  columns: [number, number, number]
  className?: string
  style?: CSSProperties
}

// Like Figma's: a header in caption gray 6 with no fill; each group as a row with air
// above it, its path in gray 6 and the last level in gray 9 semibold; the variables
// indented, by the name inside the group, in 32 px rows with no lines between them. The
// value is the one the team could edit, in gray 9; the default, the reference from
// Figma, in gray 5. A highlighted row gets the 2 px sky 5 outline, radius 4, over the
// whole row (pieces/c1-espejo-de-variables.md).
export function VariablesTable({ groups, columns, className, style }: VariablesTableProps) {
  const labels = t.fleet.flowView.variables.columns
  const width = columns[0] + columns[1] + columns[2]

  return (
    <div className={cn('shrink-0 overflow-hidden', className)} style={style}>
      <Table className="table-fixed">
        <colgroup>
          {columns.map((column, i) => (
            <col key={i} style={{ width: column }} />
          ))}
        </colgroup>
        <thead>
          <tr>
            <TableHead className="h-8 bg-transparent pl-4 text-caption text-gray-6">{labels.name}</TableHead>
            <TableHead className="h-8 bg-transparent text-caption text-gray-6">{labels.value}</TableHead>
            <TableHead className="h-8 bg-transparent text-caption text-gray-6">{labels.defaultValue}</TableHead>
          </tr>
        </thead>
        <tbody>
          {groups.map((group) => {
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
                {group.rows.map((row) => (
                  <TableRow key={row.name} className="h-8 border-0">
                    <TableCell className={cn('pl-8 text-caption', row.highlight && 'relative')}>
                      {row.highlight && (
                        <span
                          className="pointer-events-none absolute inset-y-0 left-0 rounded-badge border-2 border-sky-5"
                          style={{ width }}
                        />
                      )}
                      {row.name}
                    </TableCell>
                    <TableCell className="truncate text-caption text-gray-9">{row.value}</TableCell>
                    <TableCell className="truncate text-caption text-gray-5">{row.defaultValue}</TableCell>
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

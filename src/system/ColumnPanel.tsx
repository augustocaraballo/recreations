import { CaretDownIcon, CaretUpIcon, DotsSixVerticalIcon, PlusIcon, XIcon } from '@phosphor-icons/react'
import { useState, type ReactNode } from 'react'
import type { ColumnConfig, ColumnField } from '@/data/backoffice'
import { t } from '@/i18n'
import { cn } from '@/system/lib/utils'
import { Button } from '@/system/ui/button'
import { Input } from '@/system/ui/input'
import { Switch } from '@/system/ui/switch'

// The right panel of the List view configurator (backoffice.md §3). Pieces 16 and 17.
// Nothing in it opens or saves: the selects are drawn closed and the fields are static.
// The header stays put; the sections scroll below it when the panel is shorter.

type ColumnPanelProps = {
  title: string
  column: ColumnConfig
  // Data field cards that start expanded; the rest start collapsed to one row.
  defaultExpanded: ColumnField['key'][]
  className?: string
}

export function ColumnPanel({ title, column, defaultExpanded, className }: ColumnPanelProps) {
  const cp = t.backoffice.columnPanel

  return (
    <aside className={cn('flex w-80 flex-col divide-y divide-gray-3 border-l border-gray-3 bg-white', className)}>
      <div className="flex shrink-0 items-center justify-between gap-2 py-3 pr-3 pl-4">
        <h2 className="text-heading-md text-gray-9">{title}</h2>
        <button
          type="button"
          className="grid size-8 place-items-center rounded-sm text-gray-7 outline-none hover:bg-gray-1 focus-visible:ring-2 focus-visible:ring-sky-5"
        >
          <XIcon size={16} />
        </button>
      </div>
      <div className="min-h-0 flex-1 divide-y divide-gray-3 overflow-y-auto">
        <div className="p-4">
          <Field label={cp.displayName}>
            <Input defaultValue={title} readOnly />
          </Field>
        </div>
        <section className="flex flex-col gap-3 p-4">
          <h3 className="text-heading-sm text-gray-9">{cp.dataFields}</h3>
          <div className="flex flex-col gap-2">
            {column.fields.map((field) => (
              <DataFieldCard key={field.key} field={field} defaultExpanded={defaultExpanded.includes(field.key)} />
            ))}
          </div>
          <Button variant="secondary" className="self-start">
            <PlusIcon size={16} className="text-gray-7" />
            {cp.addDataField}
          </Button>
        </section>
        <section className="flex flex-col gap-3 p-4">
          <h3 className="text-heading-sm text-gray-9">{cp.columnOptions}</h3>
          <SwitchRow label={cp.sortable} checked={column.sortable} />
          <SwitchRow label={cp.pinColumn} checked={column.pinned} />
        </section>
        <div className="p-4">
          <Button variant="destructive">{cp.deleteColumn}</Button>
        </div>
      </div>
    </aside>
  )
}

// Clicking the header row toggles the fields. The grid row animates from 0fr to 1fr, so
// the height transition needs no measuring.
function DataFieldCard({ field, defaultExpanded }: { field: ColumnField; defaultExpanded: boolean }) {
  const cp = t.backoffice.columnPanel
  const [expanded, setExpanded] = useState(defaultExpanded)
  const Chevron = expanded ? CaretUpIcon : CaretDownIcon

  return (
    <div className="rounded-md border border-gray-3 bg-white p-4">
      <button
        type="button"
        aria-expanded={expanded}
        onClick={() => setExpanded((open) => !open)}
        className="flex w-full items-center gap-2 rounded-badge text-left outline-none focus-visible:ring-2 focus-visible:ring-sky-5"
      >
        <DotsSixVerticalIcon size={16} className="shrink-0 text-gray-5" />
        <span className="min-w-0 flex-1 truncate text-heading-sm text-gray-9">{field.key}</span>
        <Chevron size={16} className="shrink-0 text-gray-7" />
      </button>
      <div
        className={cn(
          'grid transition-[grid-template-rows] duration-200 ease-out',
          expanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
        )}
      >
        <div className="flex min-h-0 flex-col gap-3 overflow-hidden" inert={!expanded}>
          <Field label={cp.dataField} className="pt-3">
            <SelectTrigger value={field.key} />
          </Field>
          <Field label={cp.fallbackText}>
            <Input defaultValue={cp.noData} readOnly />
          </Field>
          <div className="flex flex-col gap-2">
            <span className="text-label text-gray-7">{cp.style}</span>
            <div className="flex gap-2">
              <Field label={cp.color} className="flex-1">
                <SelectTrigger value={cp.colors[field.color]} />
              </Field>
              <Field label={cp.size} className="w-24">
                <SelectTrigger value={cp.sizes[field.size]} />
              </Field>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Field({ label, className, children }: { label: string; className?: string; children: ReactNode }) {
  return (
    <label className={cn('flex flex-col gap-1', className)}>
      <span className="text-label text-gray-7">{label}</span>
      {children}
    </label>
  )
}

function SelectTrigger({ value }: { value: string }) {
  return (
    <button
      type="button"
      className="flex h-8 w-full items-center justify-between gap-2 rounded-sm border border-gray-3 bg-white px-3 text-body text-gray-8 outline-none focus-visible:ring-2 focus-visible:ring-sky-5"
    >
      <span className="truncate">{value}</span>
      <CaretDownIcon size={16} className="shrink-0 text-gray-7" />
    </button>
  )
}

function SwitchRow({ label, checked }: { label: string; checked: boolean }) {
  return (
    <label className="flex h-8 items-center justify-between text-body text-gray-8">
      {label}
      <Switch defaultChecked={checked} />
    </label>
  )
}

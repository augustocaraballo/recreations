import { DotsSixVerticalIcon, PlusIcon, TrashIcon, XIcon } from '@phosphor-icons/react'
import { useState } from 'react'
import { tabApis, type TabApi, type TabType } from '@/data/backoffice'
import { t } from '@/i18n'
import { Button } from '@/system/ui/button'
import { Dialog, DialogContent, DialogTitle } from '@/system/ui/dialog'
import { Input } from '@/system/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/system/ui/select'
import type { DetailTab } from './index'

type TabsModalProps = {
  open: boolean
  tabs: DetailTab[]
  onClose: () => void
  onSave: (tabs: DetailTab[]) => void
}

// Handle 16 · name · type 112 · trash 32, with 8 px between columns; the column labels
// use the same grid, offset by the card's border and padding, so they sit over their fields.
const row = 'grid grid-cols-[16px_minmax(0,1fr)_112px_32px] items-center gap-2'

// The tabs modal (backoffice.md §5), 560 px wide: a fixed header with a gray 3 border,
// a body that scrolls when there are many tabs, and the actions below. Opens and closes
// without a delay; no focus is moved on open or returned on close, so no ring shows.
export function TabsModal({ open, tabs, onClose, onSave }: TabsModalProps) {
  return (
    // At most to 24 px above the frame edge: 48 above, 24 below and the 16 px of sheet past
    // the edge. Beyond that the body scrolls.
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent
        className="max-h-[calc(100%-88px)] w-140 p-0"
        onOpenAutoFocus={(event) => event.preventDefault()}
        onCloseAutoFocus={(event) => event.preventDefault()}
      >
        {/* Mounted on each open, so the draft starts from the saved tabs. */}
        <Draft tabs={tabs} onSave={onSave} />
      </DialogContent>
    </Dialog>
  )
}

function Draft({ tabs, onSave }: { tabs: DetailTab[]; onSave: (tabs: DetailTab[]) => void }) {
  const tm = t.backoffice.detail.tabsModal
  const [rows, setRows] = useState(tabs)
  const update = (id: number, change: Partial<DetailTab>) =>
    setRows((current) => current.map((r) => (r.id === id ? { ...r, ...change } : r)))

  return (
    <>
      <div className="flex shrink-0 items-center gap-2 border-b border-gray-3 py-3 pr-3 pl-6">
        <DialogTitle className="flex-1">{tm.title}</DialogTitle>
        <Button
          variant="secondary"
          onClick={() => setRows((current) => [...current, { id: current.length, name: '', type: 'custom', api: null }])}
        >
          <PlusIcon size={16} className="text-gray-7" />
          {tm.addTab}
        </Button>
        {/* Drawn only, like the side panel's. */}
        <button
          type="button"
          className="grid size-8 place-items-center rounded-sm text-gray-7 outline-none hover:bg-gray-1 focus-visible:ring-2 focus-visible:ring-sky-5"
        >
          <XIcon size={16} />
        </button>
      </div>

      <div className="flex min-h-0 flex-col gap-2 overflow-y-auto p-6">
        <div className={`${row} px-[17px] text-label text-gray-7`}>
          <span />
          <span>{tm.name}</span>
          <span>{tm.type}</span>
        </div>
        {rows.map((r) => (
          <div key={r.id} className="flex flex-col gap-3 rounded-md border border-gray-3 p-4">
            <div className={row}>
              <DotsSixVerticalIcon size={16} className="text-gray-5" />
              <Input
                value={r.name}
                // A new row takes the focus, ready to type its name.
                autoFocus={r.id >= tabs.length}
                onChange={(event) => update(r.id, { name: event.target.value })}
              />
              <Select value={r.type} onValueChange={(type: TabType) => update(r.id, { type, api: null })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="custom">{tm.types.custom}</SelectItem>
                  <SelectItem value="api">{tm.types.api}</SelectItem>
                </SelectContent>
              </Select>
              <button className="grid size-8 place-items-center rounded-sm hover:bg-gray-1">
                <TrashIcon size={16} className="text-gray-7" />
              </button>
            </div>
            {r.type === 'api' && (
              // The API block hangs from the row, aligned with the name.
              <div className="ml-6 flex flex-col gap-1 rounded-sm bg-gray-1 p-3">
                <span className="text-label text-gray-7">{tm.api}</span>
                <Select value={r.api ?? undefined} onValueChange={(api: TabApi) => update(r.id, { api })}>
                  <SelectTrigger>
                    <SelectValue placeholder={tm.notSet} />
                  </SelectTrigger>
                  <SelectContent>
                    {tabApis.map((api) => (
                      <SelectItem key={api} value={api}>
                        {tm.apis[api]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <span className="text-caption text-gray-7">{tm.apiHelp}</span>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="flex shrink-0 justify-end gap-2 px-6 pb-6">
        {/* Drawn only: the take never cancels. */}
        <Button variant="secondary">{tm.cancel}</Button>
        <Button onClick={() => onSave(rows.filter((r) => r.name.trim() !== ''))}>{tm.save}</Button>
      </div>
    </>
  )
}

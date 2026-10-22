import { applicantColumn } from '@/data/backoffice'
import { t } from '@/i18n'
import { ColumnPanel } from '@/system/ColumnPanel'

export const frame = { height: 728, variant: 'loose' } as const

// The panel alone at ×1.5, in place of the sheet. It runs from the 32 px top margin to
// the bottom edge (696 px, 464 before the zoom) and scrolls inside.
export default function ColumnPanelPiece() {
  return (
    <div className="[zoom:1.5]">
      <ColumnPanel
        title={t.backoffice.list.columns.applicant}
        column={applicantColumn}
        defaultExpanded={[]}
        className="h-[464px] border-l-0"
      />
    </div>
  )
}

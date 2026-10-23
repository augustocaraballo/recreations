import { ArrowLeftIcon, DotsThreeVerticalIcon } from '@phosphor-icons/react'
import type { ReactNode } from 'react'
import { stageStyles, stateStyles, type Request } from '@/data/backoffice'
import { formatDate, t } from '@/i18n'
import { Badge } from '@/system/Badge'
import { Button } from '@/system/ui/button'

// The data header of a request (backoffice.md §5): back button, name and RUT, then labeled
// pairs, and the actions button on the right. Both buttons are drawn only.
export function DetailHeader({ request }: { request: Request }) {
  const bo = t.backoffice
  const fields = bo.detail.fields
  const stage = stageStyles[request.stage]
  const state = stateStyles[request.state]

  return (
    <div className="flex items-start justify-between gap-4">
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <Button variant="secondary" className="w-8 px-0">
            <ArrowLeftIcon size={16} className="text-gray-7" />
          </Button>
          <div>
            <h1 className="text-heading-lg text-gray-9">{request.applicantName}</h1>
            <p className="text-body text-gray-7">{request.applicantDocument}</p>
          </div>
        </div>
        <dl className="flex gap-8">
          <Pair label={fields.requestId}>{request.requestId}</Pair>
          <Pair label={fields.stage}>
            <Badge color={stage.color} emphasis={stage.emphasis}>
              {bo.stages[request.stage]}
            </Badge>
          </Pair>
          <Pair label={fields.state}>
            <Badge color={state.color} emphasis={state.emphasis}>
              {bo.states[request.state]}
            </Badge>
          </Pair>
          <Pair label={fields.createdAt}>{formatDate(request.createdAt)}</Pair>
          {request.updatedAt && <Pair label={fields.updatedAt}>{formatDate(request.updatedAt)}</Pair>}
        </dl>
      </div>
      <Button variant="secondary" className="w-8 px-0">
        <DotsThreeVerticalIcon size={16} className="text-gray-7" />
      </Button>
    </div>
  )
}

// Caption label over its value; the value row is 20 px, a badge's height or body's line.
function Pair({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <dt className="text-caption text-gray-7">{label}</dt>
      <dd className="flex h-5 items-center text-body text-gray-9 tabular-nums">{children}</dd>
    </div>
  )
}

import type { Request } from '@/data/backoffice'
import { formatDate, t } from '@/i18n'
import { cn } from '@/system/lib/utils'

// Preview of the Información general tab (backoffice.md §5): one card with four pairs in
// two columns, labels in caption gray 7 and values in body gray 9, 16 px between rows.
export function OverviewCard({ request, className }: { request: Request; className?: string }) {
  const bo = t.backoffice
  const fields = bo.detail.fields
  const pairs = [
    [fields.legalName, request.applicantName],
    [fields.document, request.applicantDocument],
    [fields.product, request.product.map((key) => bo.products[key]).join(', ')],
    [fields.createdAt, formatDate(request.createdAt)],
  ]

  return (
    <section className={cn('rounded-md border border-gray-3 bg-white p-4', className)}>
      <h2 className="text-heading-sm text-gray-9">{bo.detail.applicationDetails}</h2>
      <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-4">
        {pairs.map(([label, value]) => (
          <div key={label} className="flex flex-col gap-1">
            <dt className="text-caption text-gray-7">{label}</dt>
            <dd className="text-body text-gray-9 tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

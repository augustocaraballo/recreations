import { Fragment } from 'react'
import { t } from '@/i18n'
import { cn } from '@/system/lib/utils'

export type VersionNote = (typeof t.fleet.createModal.notes)['v2.0']

// A version's Markdown, rendered: h2 in heading.md, h3 in heading.sm, lists in body and
// `code` in monospace over gray 1. The container (padding, scroll) comes from className.
export function VersionNotes({ note, className }: { note: VersionNote; className?: string }) {
  const sections = [note.includes, note.changes]
  return (
    <div className={cn('text-body text-gray-8', className)}>
      <h2 className="text-heading-md text-gray-9">{note.title}</h2>
      <p className="mt-1">{note.intro}</p>
      {sections.map((section) => (
        <Fragment key={section.heading}>
          <h3 className="mt-4 text-heading-sm text-gray-9">{section.heading}</h3>
          <ul className="mt-1 list-disc pl-5">
            {section.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Fragment>
      ))}
      <h3 className="mt-4 text-heading-sm text-gray-9">{note.variables.heading}</h3>
      <p className="mt-1">{inlineCode(note.variables.text)}</p>
    </div>
  )
}

// Text between backticks is code.
function inlineCode(text: string) {
  return text.split('`').map((part, index) =>
    index % 2 ? (
      <code key={index} className="rounded-badge bg-gray-1 px-1 font-mono text-[13px]">
        {part}
      </code>
    ) : (
      part
    ),
  )
}

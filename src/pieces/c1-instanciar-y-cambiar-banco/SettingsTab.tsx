import { DotsThreeVerticalIcon } from '@phosphor-icons/react'
import type { ReactNode } from 'react'
import { banks } from '@/data/app-banco'
import { instancedAccount, templates } from '@/data/fleet'
import { formatDateTime, t } from '@/i18n'
import { VersionBadge } from '@/system/ComponentList'
import { Button } from '@/system/ui/button'
import { Input } from '@/system/ui/input'
import { VersionNotes, type VersionNote } from '@/system/VersionNotes'

// The template it was instanced from, at the version the modal chose.
const sourceTemplate = templates[0]
const sourceVersion = 'v2.0'

// Configuración (pieces/c1-instanciar-y-cambiar-banco.md, round 1), after DecisionRules'
// settings tab, with nothing to use and in 13 px text. The data card: the editable name,
// then every pair in one row, and the actions top right, which don't open. Then the
// description as a Markdown editor in two equal panels, the raw text and its render. What
// doesn't fit is cut by the footer.
export function SettingsTab() {
  const settings = t.fleet.flowView.settings
  const version = instancedAccount.versions[0]
  const created = formatDateTime(version.date, version.time)
  const note = t.fleet.createModal.notes[sourceVersion]

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-hidden p-6">
      <div className="flex shrink-0 gap-4 rounded-md border border-gray-3 p-4">
        <div className="flex flex-1 flex-col gap-4">
          <label className="flex w-80 flex-col gap-1">
            <span className="text-label text-gray-7">{settings.name}</span>
            <Input defaultValue={t.fleet.flowTitle} className="text-caption" />
          </label>
          <div className="flex gap-8 whitespace-nowrap">
            <Pair label={settings.version}>
              <VersionBadge number={version.number} />
            </Pair>
            <Pair label={settings.status}>
              <span className="flex items-center gap-2">
                <span className="size-2 shrink-0 rounded-full bg-yellow-5" />
                {settings.statuses[version.status]}
              </span>
            </Pair>
            <Pair label={settings.created}>{created}</Pair>
            <Pair label={settings.updated}>{created}</Pair>
            <Pair label={settings.sourceTemplate}>
              {settings.sourceTemplateValue
                .replace('{bank}', banks[sourceTemplate.bank].name)
                .replace('{space}', sourceTemplate.space)
                .replace('{version}', sourceVersion)}
            </Pair>
          </div>
        </div>
        <Button variant="secondary" aria-label={settings.actions} className="w-8 px-0">
          <DotsThreeVerticalIcon size={16} className="text-gray-7" />
        </Button>
      </div>
      <div className="flex shrink-0 flex-col gap-3 rounded-md border border-gray-3 p-4">
        <h2 className="text-label text-gray-9">{settings.description}</h2>
        <div className="grid grid-cols-2 gap-4">
          <textarea
            readOnly
            value={markdown(note)}
            rows={20}
            className="resize-none overflow-hidden rounded-sm border border-gray-3 p-3 font-mono text-caption text-gray-8 outline-none"
          />
          <VersionNotes note={note} className="rounded-sm border border-gray-3 p-3 text-caption" />
        </div>
      </div>
    </div>
  )
}

// The version's notes as the Markdown they were written in.
function markdown(note: VersionNote) {
  const list = (items: string[]) => items.map((item) => `- ${item}`).join('\n')
  return [
    `## ${note.title}`,
    note.intro,
    `### ${note.includes.heading}\n${list(note.includes.items)}`,
    `### ${note.changes.heading}\n${list(note.changes.items)}`,
    `### ${note.variables.heading}`,
    note.variables.text,
  ].join('\n\n')
}

// DESIGN.md › Pares dato/valor: caption gray 7 over the value in gray 9, 4 px apart, here
// at 13 px like the rest of the view.
function Pair({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-caption text-gray-7">{label}</span>
      <span className="flex h-5 items-center text-caption text-gray-9 tabular-nums">{children}</span>
    </div>
  )
}

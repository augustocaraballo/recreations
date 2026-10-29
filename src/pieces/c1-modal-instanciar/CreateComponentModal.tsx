import { CircleNotchIcon, MagnifyingGlassIcon, XIcon, type Icon } from '@phosphor-icons/react'
import { Fragment, useEffect, useState, type ReactNode } from 'react'
import { banks } from '@/data/app-banco'
import { accountVersions, templates, type ComponentType, type TemplateKey, type TemplateVersion } from '@/data/fleet'
import { formatDateTime, t } from '@/i18n'
import { Badge } from '@/system/Badge'
import { typeIcons, VersionBadge } from '@/system/ComponentList'
import { cn } from '@/system/lib/utils'
import { TemplateIcon } from '@/system/TemplateIcon'
import { Button } from '@/system/ui/button'
import { Dialog, DialogContent, DialogTitle } from '@/system/ui/dialog'
import { Input } from '@/system/ui/input'

type Step = 'type' | 'template' | 'version' | 'loading'
type Kind = ComponentType | 'createTemplate' | 'instantiate'

const types: ComponentType[] = ['screen', 'composite', 'basic', 'flow']
// The template the take instances; the only one Continuar goes on with.
const builtTemplate: TemplateKey = 'businessAccount'
const loadingMs = 2000

// Steps 1, 2 and the loading at 600; the version step widens for its two columns and takes
// a height set by the frame (676: 58 px of air above and below), not by the notes' length.
const narrow = 600
const wide = { width: 760, height: 560 }

type CreateComponentModalProps = {
  open: boolean
  onClose: () => void
  // The loading ended: the instance is in the space.
  onDone: () => void
}

// The Crear componente modal (pieces/c1-modal-instanciar.md, round 2): type, template,
// version and loading, centered on the frame. Its size animates between steps, so it reads
// as one modal growing. No selects, only cards; the chosen one carries the selection
// outline. Only Instanciar plantilla and "Cuenta corriente para empresas" go on. While
// loading there is no title, button or X, and nothing closes it until it ends. Mount it
// with a new key on each open, so it starts at the first step.
export function CreateComponentModal({ open, onClose, onDone }: CreateComponentModalProps) {
  const modal = t.fleet.createModal
  const [step, setStep] = useState<Step>('type')
  const [kind, setKind] = useState<Kind | null>(null)
  const [template, setTemplate] = useState<TemplateKey | null>(null)
  // The newest comes chosen.
  const [version, setVersion] = useState<TemplateVersion['number']>(accountVersions[0].number)

  useEffect(() => {
    if (step !== 'loading') return
    const timer = setTimeout(onDone, loadingMs)
    return () => clearTimeout(timer)
  }, [step, onDone])

  const loading = step === 'loading'
  const keepOpen = (event: Event) => loading && event.preventDefault()
  const size = step === 'version' ? wide : { width: narrow, height: undefined }

  const next: Record<Exclude<Step, 'loading'>, { ready: boolean; go: () => void }> = {
    type: { ready: kind !== null, go: () => kind === 'instantiate' && setStep('template') },
    template: { ready: template !== null, go: () => template === builtTemplate && setStep('version') },
    version: { ready: true, go: () => setStep('loading') },
  }
  const back: Partial<Record<Step, Step>> = { template: 'type', version: 'template' }

  return (
    <Dialog open={open} onOpenChange={(value) => !value && onClose()}>
      <DialogContent
        centered
        animateSize
        width={size.width}
        height={size.height}
        className="p-0"
        onOpenAutoFocus={(event) => event.preventDefault()}
        onCloseAutoFocus={(event) => event.preventDefault()}
        onEscapeKeyDown={keepOpen}
        onInteractOutside={keepOpen}
      >
        {loading ? (
          <div className="flex flex-col items-center px-6 py-16 text-center">
            <CircleNotchIcon size={32} className="animate-spin text-royal-5" />
            <DialogTitle className="mt-4">{modal.loading.title}</DialogTitle>
            <p className="mt-1 text-body text-gray-7">{modal.loading.description}</p>
          </div>
        ) : (
          <>
            <div className="flex shrink-0 items-center gap-2 border-b border-gray-3 py-3 pr-3 pl-6">
              <DialogTitle className="flex-1 text-heading-sm">{modal.steps[step]}</DialogTitle>
              {/* Drawn only, like the side panel's. */}
              <button
                type="button"
                aria-label={modal.close}
                className="grid size-8 place-items-center rounded-sm text-gray-7 outline-none hover:bg-gray-1 focus-visible:ring-2 focus-visible:ring-sky-5"
              >
                <XIcon size={16} />
              </button>
            </div>

            {step === 'version' ? (
              // Only the notes scroll: the body fills what the header and footer leave.
              <div className="flex min-h-0 flex-1 flex-col p-4">
                <VersionStep version={version} onPick={setVersion} />
              </div>
            ) : (
              <div className="flex flex-col p-6">
                {step === 'type' && <TypeStep kind={kind} onPick={setKind} />}
                {step === 'template' && <TemplateStep template={template} onPick={setTemplate} />}
              </div>
            )}

            <div className="flex shrink-0 justify-end gap-2 px-6 pb-6">
              {step === 'type' ? (
                <Button variant="secondary" onClick={onClose}>
                  {modal.cancel}
                </Button>
              ) : (
                <Button variant="secondary" onClick={() => setStep(back[step]!)}>
                  {modal.back}
                </Button>
              )}
              <Button disabled={!next[step].ready} onClick={next[step].go}>
                {modal.continue}
              </Button>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}

// A card to pick: white, gray 3 border, radius 12; chosen, a 2 px sky 5 outline (its
// border plus a 1 px ring, as in StylePanel), without the hover fill.
const pickable = (selected: boolean) =>
  cn(
    'rounded-md border bg-white text-left outline-none focus-visible:ring-2 focus-visible:ring-sky-5',
    selected ? 'border-sky-5 ring-1 ring-sky-5' : 'border-gray-3 hover:bg-gray-1',
  )

// Icon and name in semibold; a description, if any, in caption gray 7.
function OptionCard({
  icon,
  name,
  description,
  selected,
  onClick,
}: {
  icon: ReactNode
  name: string
  description?: string
  selected: boolean
  onClick: () => void
}) {
  return (
    <button type="button" onClick={onClick} className={cn('flex items-center gap-3 px-4 py-3', pickable(selected))}>
      {icon}
      <span className="flex min-w-0 flex-col">
        <span className="text-body font-semibold text-gray-9">{name}</span>
        {description && <span className="text-caption text-gray-7">{description}</span>}
      </span>
    </button>
  )
}

function typeIcon(TypeIcon: Icon) {
  return <TypeIcon size={20} className="shrink-0 text-royal-5" />
}

// Two columns: the four types, a divider, then the two template options.
function TypeStep({ kind, onPick }: { kind: Kind | null; onPick: (kind: Kind) => void }) {
  const modal = t.fleet.createModal
  return (
    <div className="flex flex-col">
      <div className="grid grid-cols-2 gap-2">
        {types.map((type) => (
          <OptionCard
            key={type}
            icon={typeIcon(typeIcons[type])}
            name={modal.types[type]}
            selected={kind === type}
            onClick={() => onPick(type)}
          />
        ))}
      </div>
      <div className="my-4 h-px bg-gray-3" />
      <div className="grid grid-cols-2 gap-2">
        {(['createTemplate', 'instantiate'] as const).map((key) => (
          <OptionCard
            key={key}
            icon={<TemplateIcon size={20} />}
            name={modal[key].name}
            description={modal[key].description}
            selected={kind === key}
            onClick={() => onPick(key)}
          />
        ))}
      </div>
    </div>
  )
}

// "Banco Norte · Squad Onboarding": where a template comes from.
function origin(key: TemplateKey) {
  const { bank, space } = templates.find((template) => template.key === key)!
  return `${banks[bank].name} · ${space}`
}

function TemplateStep({ template, onPick }: { template: TemplateKey | null; onPick: (key: TemplateKey) => void }) {
  const modal = t.fleet.createModal
  return (
    <div className="flex flex-col gap-4">
      {/* Drawn only. */}
      <div className="relative">
        <MagnifyingGlassIcon size={16} className="absolute top-2 left-3 text-gray-7" />
        <Input placeholder={modal.searchTemplates} className="pl-9" />
      </div>
      <div className="flex flex-col gap-2">
        {templates.map(({ key }) => (
          <OptionCard
            key={key}
            icon={<TemplateIcon size={20} />}
            name={t.fleet.templates[key]}
            description={origin(key)}
            selected={template === key}
            onClick={() => onPick(key)}
          />
        ))}
      </div>
    </div>
  )
}

// Versions on the left; on the right, a box with the template fixed on top and the chosen
// version's notes below, the only thing that scrolls.
function VersionStep({
  version,
  onPick,
}: {
  version: TemplateVersion['number']
  onPick: (number: TemplateVersion['number']) => void
}) {
  const modal = t.fleet.createModal
  const notes = modal.notes
  // v1.3's notes are not written: it shows v2.0's.
  const note = version === 'v1.3' ? notes['v2.0'] : notes[version]

  return (
    <div className="grid min-h-0 flex-1 grid-cols-[220px_minmax(0,1fr)] gap-4">
      <div className="flex flex-col gap-2">
        {accountVersions.map((v, index) => (
          <button
            key={v.number}
            type="button"
            onClick={() => onPick(v.number)}
            className={cn('flex flex-col items-start gap-1 px-3 py-2', pickable(version === v.number))}
          >
            <span className="flex gap-1">
              <VersionBadge number={v.number} />
              {/* The last version uploaded; not a status. */}
              {index === 0 && (
                <Badge color="green" emphasis="subtle" className="text-green-7">
                  {modal.latest}
                </Badge>
              )}
            </span>
            <span className="text-caption text-gray-6 tabular-nums">{formatDateTime(v.date, v.time)}</span>
          </button>
        ))}
      </div>
      <div className="flex min-h-0 flex-col overflow-hidden rounded-sm border border-gray-3">
        <div className="flex shrink-0 items-center gap-3 border-b border-gray-3 px-6 py-3">
          <TemplateIcon size={20} />
          <div className="flex flex-col">
            <span className="text-body font-semibold text-gray-9">{t.fleet.templates[builtTemplate]}</span>
            <span className="text-caption text-gray-7">{origin(builtTemplate)}</span>
          </div>
        </div>
        <Notes note={note} />
      </div>
    </div>
  )
}

type Note = (typeof t.fleet.createModal.notes)['v2.0']

// The version's Markdown, rendered: h2 in heading.md, h3 in heading.sm, lists in body and
// `code` in monospace over gray 1. Its own scroll, with the bar always visible (a styled
// WebKit scrollbar is never the overlay kind that macOS hides).
function Notes({ note }: { note: Note }) {
  const sections = [note.includes, note.changes]
  return (
    <div className="min-h-0 flex-1 overflow-y-auto p-6 text-body text-gray-8 [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-gray-4">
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

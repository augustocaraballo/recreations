import { ArrowLeftIcon, CaretDownIcon, PuzzlePieceIcon } from '@phosphor-icons/react'
import { banks } from '@/data/app-banco'
import { dataCollection, dataGroups, dataSubgroups } from '@/data/fleet'
import { t } from '@/i18n'
import { portadasEs } from '@/i18n/portadas-es'
import './fleet-variables.css'

// /figma/c1-espejo-fleet (pieces/c1-espejo-de-variables.md): a replica of the Variables
// tab of c1-instanciar-y-cambiar-banco, same structure and measures, with the `data`
// collection in Banco Cardinal mode and no gallery. Augusto captures it with the Figma
// plugin and composes the piece there. Rules from the plugin test (as in Screens.tsx):
// - every element carries its layer name as aria-label;
// - only flex, longhand CSS properties, no wrapper the same size as its parent;
// - no outline on Header / title: Augusto draws it in Figma.

const product = 'BusinessChecking'
const screen = 'ScreenRegister'
const lastGroup = 'Phone'

type NavRow = { label: string; depth: 0 | 1 | 2; open?: boolean; active?: boolean }

// Todas · BusinessChecking (open) › ScreenRegister (active) › Stepper, Header,
// FormRegister · ScreenOtp · ScreenEvaluation · SidebarBrand, in Figma's order.
function navRows(): NavRow[] {
  const rows: NavRow[] = [
    { label: t.fleet.flowView.variables.all, depth: 0 },
    { label: product, depth: 0, open: true },
  ]
  for (const name of dataSubgroups([product])) {
    const active = name === screen
    rows.push({ label: name, depth: 1, open: active, active })
    if (active) for (const sub of dataSubgroups([product, name])) rows.push({ label: sub, depth: 2 })
  }
  return rows
}

function Field({ name, label, value }: { name: string; label: string; value: string }) {
  return (
    <div aria-label={name} className="fv-field">
      <span aria-label="Label" className="fv-field-label">
        {label}
      </span>
      <div aria-label="Select" className="fv-select">
        <span aria-label="Value" className="fv-text fv-truncate">
          {value}
        </span>
        <CaretDownIcon aria-label="Caret" size={16} className="fv-caret" />
      </div>
    </div>
  )
}

export function FleetVariables() {
  const variables = t.fleet.flowView.variables
  const groups = []
  for (const group of dataGroups([product, screen])) {
    groups.push(group)
    if (group.path.at(-1) === lastGroup) break
  }

  return (
    <div aria-label="VariablesTab" className="fv-sheet">
      <div aria-label="Header" className="fv-header">
        <div aria-label="Back" className="fv-back">
          <ArrowLeftIcon aria-label="ArrowLeft" size={16} className="fv-back-icon" />
        </div>
        <PuzzlePieceIcon aria-label="Icon" size={20} className="fv-title-icon" />
        <h1 aria-label="Title" className="fv-title">
          {t.fleet.flowTitle}
        </h1>
      </div>
      <div aria-label="Body" className="fv-body">
        <div aria-label="Sidebar" className="fv-sidebar">
          <div aria-label="Selects" className="fv-selects">
            <Field name="Collection" label={variables.collection} value={dataCollection} />
            <Field name="Mode" label={variables.mode} value={banks.cardinal.name} />
          </div>
          <div aria-label="GroupNav" className="fv-nav">
            {navRows().map((row) => (
              <div
                key={`${row.depth}-${row.label}`}
                aria-label="Group"
                className={`fv-nav-row fv-depth-${row.depth}${row.active ? ' fv-active' : ''}`}
              >
                <span aria-label="Chevron" className="fv-chevron">
                  {row.open && <CaretDownIcon aria-label="CaretDown" size={16} className="fv-chevron-icon" />}
                </span>
                <span aria-label="Label" className="fv-text">
                  {row.label}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div aria-label="VariablesTable" className="fv-table">
          <div aria-label="TableHeader" className="fv-table-header">
            <span aria-label="Name" className="fv-th fv-col-name">
              {variables.columns.name}
            </span>
            <span aria-label="Value" className="fv-th fv-col-value">
              {variables.columns.value}
            </span>
            <span aria-label="Default" className="fv-th fv-col-value">
              {variables.columns.defaultValue}
            </span>
          </div>
          {groups.map((group) => (
            <div key={group.path.join('/')} aria-label="Group" className="fv-group">
              <div aria-label="GroupTitle" className="fv-group-title">
                <span aria-label="Path" className="fv-text fv-c-gray-6">
                  {group.path.slice(0, -1).join(' / ')} /
                </span>
                <span aria-label="Current" className="fv-text fv-semibold">
                  {group.path.at(-1)}
                </span>
              </div>
              {group.variables.map((variable) => (
                <div key={variable.name} aria-label="Row" className="fv-row">
                  <span aria-label="Name" className="fv-cell fv-col-name fv-name fv-truncate">
                    {variable.name}
                  </span>
                  <span aria-label="Value" className="fv-cell fv-col-value fv-c-gray-9 fv-truncate">
                    {variable.value}
                  </span>
                  <span aria-label="Default" className="fv-cell fv-col-value fv-c-gray-5 fv-truncate">
                    {variable.value}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// /figma/c1-espejo-fleet: the tab alone on #EDEDED, inside #asset. With ?rec=1, nothing
// else; without it, a link back to the guide. ?lang=en switches Fleet's labels; the
// data stays as it is.
export default function FleetVariablesPage({ rec }: { rec: boolean }) {
  return (
    <main className="fv-page">
      {!rec && (
        <nav className="fv-nav-links">
          <a href="/portadas">{portadasEs.guide.title}</a>
          <span>c1-espejo-fleet</span>
        </nav>
      )}
      <div id="asset" className="fv-asset">
        <FleetVariables />
      </div>
    </main>
  )
}

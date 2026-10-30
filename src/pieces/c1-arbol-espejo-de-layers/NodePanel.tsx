import type { ReactNode } from 'react'
import type { NodeFunction, TreeNode } from '@/data/fleet'
import { t } from '@/i18n'
import { SidePanel } from '@/system/SidePanel'
import { TabAddButton } from '@/system/Tab'

type FunctionSection = 'hooks' | 'lifecycle' | 'triggers'

// The properties panel of the selected node (pieces/c1-arbol-espejo-de-layers.md): 288 px,
// part of the view (no X). Its header is the node; then only the sections that apply to
// it. The + and fx buttons are drawn only.
export function NodePanel({ node, icon }: { node: TreeNode; icon: ReactNode }) {
  const e = t.fleet.editor

  return (
    <SidePanel
      closable={false}
      className="w-72 shrink-0"
      icon={icon}
      title={node.name}
      subtitle={<span className="font-mono text-caption text-gray-7">{node.id}</span>}
    >
      {node.props ? (
        <section className="flex flex-col gap-3 p-4">
          <div className="flex flex-col">
            <h3 className="flex h-6 items-center text-label text-gray-7">{e.sections.props}</h3>
            <p className="text-caption text-gray-6">{e.fromFigma}</p>
          </div>
          <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 font-mono text-caption">
            {node.props.map(([key, value]) => (
              <div key={key} className="contents">
                <dt className="text-gray-7">{key}</dt>
                <dd className="text-gray-9">{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      ) : (
        <p className="p-4 text-caption text-gray-6">{e.notAComponent}</p>
      )}
      {(['hooks', 'lifecycle', 'triggers'] as const).map(
        (section) => node[section] && <Functions key={section} section={section} functions={node[section]} />,
      )}
    </SidePanel>
  )
}

// A section of functions, each one a card that sums up what is set in its modal.
function Functions({ section, functions }: { section: FunctionSection; functions: NodeFunction[] }) {
  const e = t.fleet.editor

  return (
    <section className="flex flex-col gap-3 p-4">
      <div className="flex items-center justify-between">
        <h3 className="text-label text-gray-7">{e.sections[section]}</h3>
        <TabAddButton label={e.add[section]} />
      </div>
      <ul className="flex flex-col gap-2">
        {functions.map(({ name, detail }) => (
          <li key={name} className="flex items-center gap-2 rounded-sm border border-gray-3 bg-white px-3 py-2">
            <div className="flex min-w-0 flex-1 flex-col">
              <span className="truncate font-mono text-body text-gray-9">{name}</span>
              <span className="text-caption text-gray-7">
                {'key' in detail ? e.functions[detail.key] : detail.event}
              </span>
            </div>
            <button
              type="button"
              className="grid size-7 shrink-0 place-items-center rounded-sm bg-white text-body text-royal-5 italic shadow-sm outline-none focus-visible:ring-2 focus-visible:ring-sky-5"
            >
              fx
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}

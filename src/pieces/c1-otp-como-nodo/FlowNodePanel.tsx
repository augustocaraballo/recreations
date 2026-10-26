import { FlowArrowIcon, WarningCircleIcon, WarningIcon } from '@phosphor-icons/react'
import type { FlowKey } from '@/data/fleet'
import { t } from '@/i18n'
import { cn } from '@/system/lib/utils'
import { SidePanel } from '@/system/SidePanel'
import { TemplateIcon } from '@/system/TemplateIcon'
import { Button } from '@/system/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/system/ui/select'

export type Issue = { level: 'error' | 'warning'; text: string }

type FlowNodePanelProps = {
  id: string
  // The component it runs, once chosen; the node takes its name.
  flow: FlowKey | null
  onPickFlow: (flow: FlowKey) => void
  issues: Issue[]
  onClose: () => void
}

// The properties panel of a Flow node (fleet.md §3.4). The header is the node: its type
// icon and its id; once it runs a component, that component's name above the id and, for
// a template, the puzzle icon. Below, which component it runs, the data mapping (drawn,
// does nothing) and its alerts, as console lines.
export function FlowNodePanel({ id, flow, onPickFlow, issues, onClose }: FlowNodePanelProps) {
  const p = t.fleet.nodePanel

  return (
    <SidePanel
      floating
      className="w-full"
      onClose={onClose}
      // Both components are templates.
      icon={flow ? <TemplateIcon size={20} /> : <FlowArrowIcon size={20} className="shrink-0 text-royal-5" />}
      title={flow && t.fleet.flows[flow]}
      subtitle={<span className="font-mono text-caption text-gray-7">{id}</span>}
    >
      <section className="flex flex-col gap-4 p-4">
        <div className="flex flex-col gap-1">
          <span className="text-label text-gray-7">{p.component}</span>
          <Select value={flow ?? ''} onValueChange={(value) => onPickFlow(value as FlowKey)}>
            <SelectTrigger>
              <SelectValue placeholder={t.fleet.canvas.notSet} />
            </SelectTrigger>
            <SelectContent>
              {(Object.keys(t.fleet.flows) as FlowKey[]).map((key) => (
                <SelectItem key={key} value={key}>
                  {/* Both are templates instanced in this space. */}
                  <span className="flex items-center gap-2">
                    <TemplateIcon />
                    {t.fleet.flows[key]}
                  </span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <Button variant="secondary" className="w-full">
          {p.dataMapping}
        </Button>
      </section>
      {issues.length > 0 && (
        <section className="flex flex-col gap-1 p-4">
          {/* Like the select's label. */}
          <h3 className="text-label text-gray-7">{p.alerts}</h3>
          <ul className="flex flex-col gap-1">
            {issues.map(({ level, text }) => {
              const LevelIcon = level === 'error' ? WarningCircleIcon : WarningIcon
              return (
                <li
                  key={text}
                  className={cn(
                    'flex items-start gap-2 rounded-sm px-2 py-1',
                    level === 'error' ? 'bg-red-1 text-red-7' : 'bg-yellow-1 text-yellow-7',
                  )}
                >
                  <LevelIcon size={16} className="shrink-0" />
                  {/* 12 px: console text, read as a block (an accepted exception to the
                      13 px floor, DESIGN.md). */}
                  <code className="font-mono text-[12px]/4">{text}</code>
                </li>
              )
            })}
          </ul>
        </section>
      )}
    </SidePanel>
  )
}

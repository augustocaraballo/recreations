import { ArrowsSplitIcon, BrowserIcon, FlowArrowIcon, LightningIcon, PlaceholderIcon } from '@phosphor-icons/react'
import type { ReactNode } from 'react'
import type { FlowNode } from '@/data/fleet'
import { t } from '@/i18n'
import { cn } from '@/system/lib/utils'
import { TemplateIcon } from '@/system/TemplateIcon'
import { connectorSize, nodeBox, screenSize, type Point } from './geometry'

// The canvas nodes (fleet.md §3.1), absolutely placed in canvas units. All light, with a
// border one step darker. A subflow that is an instanced template (from another team)
// only differs in its title's icon. Each carries `data-node-id`, so the canvas knows
// which one a click lands on.

// Selected: a royal 5 outline, 2 px on screen at any zoom (the canvas sets --canvas-2px).
const selectedOutline = 'outline-solid outline-(length:--canvas-2px) outline-royal-5'

type NodeProps = {
  node: FlowNode
  selected?: boolean
  // The thumbnail of a screen node: the real screen, scaled (the caller picks the bank).
  renderScreen: (name: Extract<FlowNode, { kind: 'screen' }>['screen']) => ReactNode
}

export function CanvasNode({ node, selected = false, renderScreen }: NodeProps) {
  const box = nodeBox(node)
  const style = { left: box.left, top: box.top, width: box.right - box.left, height: box.bottom - box.top }
  const hit = { 'data-node-id': node.id }

  switch (node.kind) {
    case 'screen':
      return (
        <div {...hit} className="absolute flex flex-col gap-2" style={style}>
          <p className="flex h-5 items-center gap-1.5 text-body text-gray-9">
            <BrowserIcon size={16} className="shrink-0 text-gray-7" />
            {node.screen}
          </p>
          <div
            className="overflow-hidden rounded-sm bg-white ring-1 ring-gray-3"
            style={{ width: screenSize.width, height: screenSize.thumbHeight }}
          >
            {renderScreen(node.screen)}
          </div>
        </div>
      )
    case 'start':
    case 'end':
      return (
        <div
          {...hit}
          className="absolute flex items-center justify-center rounded-full border border-royal-3 bg-royal-1 text-heading-sm text-royal-7"
          style={style}
        >
          {node.kind === 'start' ? t.fleet.canvas.start : t.fleet.canvas.end}
        </div>
      )
    case 'decision':
      return (
        <div {...hit} className="absolute flex items-center justify-center" style={style}>
          {/* A square turned 45°, whose corners touch the box: the connectors sit on them. */}
          <span className="absolute size-[45.25px] rotate-45 rounded-badge border border-green-3 bg-green-1" />
          {/* Turned to follow the flow: stem on the left, where the cable comes in, and
              both branches opening to the right, arrowheads pointing right. */}
          <ArrowsSplitIcon size={24} className="relative -rotate-90 text-green-7" />
          <NodeName>{node.name}</NodeName>
        </div>
      )
    case 'action':
      return (
        <div
          {...hit}
          className="absolute flex items-center justify-center rounded-sm border border-red-3 bg-red-1"
          style={style}
        >
          <LightningIcon size={24} className="text-red-7" />
          <NodeName>{node.name}</NodeName>
        </div>
      )
    case 'subflow':
      return (
        <div {...hit} className={cn('absolute rounded-md border border-royal-5', selected && selectedOutline)} style={style}>
          <p className="absolute top-3 left-4 flex items-center gap-1.5 text-heading-sm text-royal-7">
            {node.template ? <TemplateIcon /> : <FlowArrowIcon size={16} className="text-royal-5" />}
            {t.fleet.flows[node.flow]}
          </p>
        </div>
      )
    case 'empty':
      return (
        <div {...hit} className="absolute flex flex-col gap-2" style={style}>
          <p className="flex h-5 items-center gap-1.5 text-body text-gray-9">
            <FlowArrowIcon size={16} className="shrink-0 text-gray-7" />
            {node.name}
          </p>
          <div
            className={cn(
              'flex flex-col items-center justify-center gap-2 rounded-sm bg-white ring-1 ring-gray-3',
              selected && selectedOutline,
            )}
            style={{ height: screenSize.thumbHeight }}
          >
            <PlaceholderIcon size={32} className="text-gray-4" />
            <span className="text-body text-gray-5">{t.fleet.canvas.notSet}</span>
          </div>
        </div>
      )
  }
}

// A decision's or an action's name (its id), above it and centered, like a screen's title.
function NodeName({ children }: { children: string }) {
  return <p className="absolute bottom-full mb-2 text-body whitespace-nowrap text-gray-9">{children}</p>
}

// A connector: half inside the node, half out. Always white, attached or free; the
// border darkens on hover or while a cable is dragged from or over it, and the cursor is
// a crosshair: a cable starts here (fleet.md §3.2).
type ConnectorProps = {
  at: Point
  node: string
  port: 'in' | 'out'
  active?: boolean
}

export function Connector({ at, node, port, active = false }: ConnectorProps) {
  return (
    <span
      data-port={port}
      data-port-node={node}
      className={cn(
        'absolute cursor-crosshair rounded-full border-[1.5px] bg-white hover:border-gray-7',
        active ? 'border-gray-7' : 'border-gray-5',
      )}
      style={{
        left: at.x - connectorSize / 2,
        top: at.y - connectorSize / 2,
        width: connectorSize,
        height: connectorSize,
      }}
    />
  )
}

// The condition on a decision cable, centered on its middle (fleet.md §3.3).
export function ConditionLabel({ at, children }: { at: Point; children: string }) {
  return (
    <span
      className="absolute -translate-1/2 rounded-badge border border-green-3 bg-green-1 px-1.5 text-caption whitespace-nowrap text-green-8"
      style={{ left: at.x, top: at.y }}
    >
      {children}
    </span>
  )
}

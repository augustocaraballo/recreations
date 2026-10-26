import { PlusIcon, TreeViewIcon } from '@phosphor-icons/react'
import {
  Fragment,
  useLayoutEffect,
  useRef,
  useState,
  type ComponentProps,
  type PointerEvent,
} from 'react'
import type { Flow } from '@/data/fleet'
import { t } from '@/i18n'
import { cn } from '@/system/lib/utils'
import { Button } from '@/system/ui/button'
import { cableMiddle, cablePath, flowBounds, inputPort, outputPort } from './geometry'
import { CanvasNode, ConditionLabel, Connector } from './nodes'

// The first view: the flow's left edge 24 px from the canvas's, and at least 32 px of free
// canvas above and below it. That sets the zoom, which then stays fixed.
const startMargin = { x: 24, y: 32 }
// How much empty canvas a drag can show beside the flow, on any side, in screen px.
const panSlack = 160
// Augusto's trial for the + (fleet.md §3): a gradient from sky 6 (bottom left) to this
// turquoise (top right), so the canvas's call to action no longer matches Guardar. On
// hover, darker and subtler: halfway from sky 6 to royal 6, and from the turquoise to
// sky 5. Outside the tokens until he approves them.
const TRIAL_ADD_GRADIENT_END = '#40E0D0'
const TRIAL_ADD_HOVER_START = '#2F6BC4'
const TRIAL_ADD_HOVER_END = '#2BB8CC'

type Pan = { x: number; y: number }

type FlowCanvasProps = {
  flow: Flow
  renderScreen: ComponentProps<typeof CanvasNode>['renderScreen']
}

// The flow's canvas (fleet.md §3) at a fixed zoom, vertically centered at the start.
// Everything inside (thumbnails, titles, labels, connectors) shares that one scale, as in
// Fleet; cables keep 1.5 px on screen. The only interaction: dragging the canvas (pan), in
// both axes, until at most `panSlack` of empty canvas shows beside the flow. The node
// navigator (top left) and the + (bottom right) float over it at 1x, stay put while
// panning and do nothing.
export function FlowCanvas({ flow, renderScreen }: FlowCanvasProps) {
  const canvasRef = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState<{ width: number; height: number } | null>(null)
  // Where the flow's origin is on screen; null until the first drag: the first view.
  const [pan, setPan] = useState<Pan | null>(null)
  const drag = useRef<{ pointer: Pan; pan: Pan } | null>(null)
  const [dragging, setDragging] = useState(false)

  // The frame is fixed, so measuring once is enough.
  useLayoutEffect(() => {
    const { clientWidth, clientHeight } = canvasRef.current!
    setSize({ width: clientWidth, height: clientHeight })
  }, [])

  const bounds = flowBounds(flow.nodes)
  const byId = new Map(flow.nodes.map((node) => [node.id, node]))
  const cables = flow.edges.map((edge) => {
    const from = outputPort(byId.get(edge.from)!)
    const to = inputPort(byId.get(edge.to)!)
    return { edge, from, to }
  })

  let scale = 1
  let first: Pan = { x: 0, y: 0 }
  let clamp = (p: Pan) => p
  if (size) {
    scale = (size.height - 2 * startMargin.y) / (bounds.bottom - bounds.top)
    first = {
      x: startMargin.x - bounds.left * scale,
      y: (size.height - (bounds.bottom - bounds.top) * scale) / 2 - bounds.top * scale,
    }
    // Each axis stops when `panSlack` of empty canvas shows past the flow's edge.
    const limit = (value: number, canvas: number, start: number, end: number) => {
      const a = canvas - panSlack - end * scale
      const b = panSlack - start * scale
      return Math.min(Math.max(a, b), Math.max(Math.min(a, b), value))
    }
    clamp = (p) => ({
      x: limit(p.x, size.width, bounds.left, bounds.right),
      y: limit(p.y, size.height, bounds.top, bounds.bottom),
    })
  }
  const at = pan ?? first
  const transform = size ? `translate(${at.x}px, ${at.y}px) scale(${scale})` : undefined

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    // The floating buttons are not the canvas.
    if (event.button !== 0 || (event.target as Element).closest('button')) return
    event.currentTarget.setPointerCapture(event.pointerId)
    drag.current = { pointer: { x: event.clientX, y: event.clientY }, pan: at }
    setDragging(true)
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!drag.current) return
    const { pointer, pan: from } = drag.current
    setPan(clamp({ x: from.x + event.clientX - pointer.x, y: from.y + event.clientY - pointer.y }))
  }

  function onPointerEnd() {
    drag.current = null
    setDragging(false)
  }

  return (
    <div
      ref={canvasRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerEnd}
      onPointerCancel={onPointerEnd}
      className={cn(
        'relative min-h-0 flex-1 touch-none overflow-hidden bg-gray-1 bg-[radial-gradient(circle_at_1px_1px,var(--color-gray-3)_1px,transparent_0)] bg-size-[16px_16px] select-none',
        dragging ? 'cursor-grabbing' : 'cursor-grab',
      )}
    >
      {/* Hidden until measured, so it never shows at the wrong scale. */}
      <div className="absolute top-0 left-0 origin-top-left" style={{ transform, visibility: size ? undefined : 'hidden' }}>
        {/* Subflows first: their nodes and cables draw over them. */}
        {flow.nodes
          .filter((node) => node.kind === 'subflow')
          .map((node) => (
            <CanvasNode key={node.id} node={node} renderScreen={renderScreen} />
          ))}
        <svg className="absolute top-0 left-0 overflow-visible" width={1} height={1} aria-hidden>
          {cables.map(({ edge, from, to }) => (
            <path
              key={`${edge.from}-${edge.to}`}
              d={cablePath(from, to)}
              fill="none"
              className="stroke-gray-5"
              // 1.5 px on screen at any zoom: scaled with the rest, the cables thinned to
              // ~0.6 px and blended into the dot grid (approved by Augusto, cables only).
              // Not `vector-effect: non-scaling-stroke`: Chrome ignores the CSS transform
              // of an HTML ancestor, so the width is divided by the scale instead.
              strokeWidth={1.5 / scale}
            />
          ))}
        </svg>
        {flow.nodes
          .filter((node) => node.kind !== 'subflow')
          .map((node) => (
            <CanvasNode key={node.id} node={node} renderScreen={renderScreen} />
          ))}
        {cables.map(
          ({ edge, from, to }) =>
            edge.condition && (
              <ConditionLabel key={`${edge.from}-${edge.to}`} at={cableMiddle(from, to)}>
                {edge.condition}
              </ConditionLabel>
            ),
        )}
        {/* Connectors on top: inputs on the left, outputs on the right. Start has only an
            output and End only an input. */}
        {flow.nodes.map((node) => (
          <Fragment key={node.id}>
            {node.kind !== 'start' && <Connector at={inputPort(node)} />}
            {node.kind !== 'end' && <Connector at={outputPort(node)} />}
          </Fragment>
        ))}
      </div>
      <Button
        variant="secondary"
        aria-label={t.fleet.canvas.navigator}
        className="absolute top-3 left-3 w-8 cursor-default px-0 shadow-sm"
      >
        <TreeViewIcon size={16} className="text-gray-7" />
      </Button>
      <Button
        aria-label={t.fleet.canvas.addNode}
        className="group absolute right-4 bottom-4 size-10 cursor-default overflow-hidden rounded-full px-0 shadow-md"
        style={{ backgroundImage: `linear-gradient(to top right, var(--color-sky-6), ${TRIAL_ADD_GRADIENT_END})` }}
      >
        {/* A gradient can't transition, so the hover one fades in on top (150 ms). */}
        <span
          className="absolute inset-0 opacity-0 transition-opacity duration-150 group-hover:opacity-100"
          style={{ backgroundImage: `linear-gradient(to top right, ${TRIAL_ADD_HOVER_START}, ${TRIAL_ADD_HOVER_END})` }}
        />
        <PlusIcon size={20} className="relative" />
      </Button>
    </div>
  )
}

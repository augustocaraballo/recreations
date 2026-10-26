import { PlusIcon, TreeViewIcon } from '@phosphor-icons/react'
import {
  Fragment,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ComponentProps,
  type CSSProperties,
  type PointerEvent,
  type ReactNode,
} from 'react'
import type { Flow, FlowNode } from '@/data/fleet'
import { t } from '@/i18n'
import { cn } from '@/system/lib/utils'
import { Button } from '@/system/ui/button'
import { Popover, PopoverContent, PopoverTrigger } from '@/system/ui/popover'
import { cableMiddle, cablePath, flowBounds, inputPort, outputPort, type Point } from './geometry'
import { CanvasNode, ConditionLabel, Connector } from './nodes'

// The first view: the flow's left edge 24 px from the canvas's, and at least 32 px of free
// canvas above and below it. That sets the zoom, which then stays fixed.
const startMargin = { x: 24, y: 32 }
// How much empty canvas a drag can show beside the flow, on any side, in screen px.
const panSlack = 160
// Below this much movement (screen px), a press is a click, not a pan.
const clickSlop = 4
// How near (screen px) a dragged cable has to be to an input to snap to it.
const portReach = 10
// Zoom, when a piece allows it: from half to 1.5 times the first view's scale.
const zoomRange = { min: 0.5, max: 1.5 }
// The properties panel (fleet.md §3.4): 256 wide, 8 from the canvas's top, right and
// bottom. While it shows, the + sits to its left, 8 apart, bottom-aligned with it.
const panelWidth = 256
const addSpot = { closed: { right: 16, bottom: 16 }, open: { right: 8 + panelWidth + 8, bottom: 8 } }
// The + (fleet.md §3, DESIGN.md › Botón + del canvas): a gradient from sky 6 (bottom
// left) to this turquoise (top right), so the canvas's call to action doesn't match
// Guardar. On hover, darker and subtler: halfway from sky 6 to royal 6, and from the
// turquoise to sky 5. Only this button uses them, so they stay outside the tokens.
const ADD_GRADIENT_END = '#40E0D0'
const ADD_HOVER_START = '#2F6BC4'
const ADD_HOVER_END = '#2BB8CC'

type Pan = { x: number; y: number }

type Drag =
  // `on`: what the press started on, which a click (a press without moving) acts on.
  | { kind: 'pan'; pointer: Pan; pan: Pan; on: { node: string } | 'canvas' | 'other'; moved: boolean }
  | { kind: 'cable'; from: string }

// A cable being dragged from an output: to the cursor, or to the input it snapped to.
type Wire = { from: string; to: Point; target: string | null }

type FlowCanvasProps = {
  flow: Flow
  renderScreen: ComponentProps<typeof CanvasNode>['renderScreen']
  // A fixed view instead of fitting the flow's height: this canvas point at the center.
  view?: { center: Point; scale: number }
  selectedId?: string | null
  onSelectNode?: (id: string) => void
  onCanvasClick?: () => void
  // Which outputs a cable can be dragged from, and which inputs it can end at.
  connectable?: { from: (id: string) => boolean; to: (from: string, to: string) => boolean }
  onConnect?: (from: string, to: string) => void
  // Nodes that just appeared grow together from `origin` (with the cables between them).
  // When it ends, `onEnd` lets the piece drop `grow`: the nodes move back to the plain
  // layers, so no animated layer is left behind (it left traces when panning).
  grow?: { ids: string[]; origin: Point; onEnd: () => void }
  // The node types' popover of the +.
  addMenu?: { open: boolean; onOpenChange: (open: boolean) => void; content: ReactNode }
  // The properties panel, floating at the right; presses on it are not the canvas's.
  panel?: ReactNode
  // Pinch or Ctrl/Cmd + wheel zooms around the cursor, within `zoomRange`.
  zoomable?: boolean
}

// The flow's canvas (fleet.md §3) at a fixed zoom: fitted to the flow's height (vertically
// centered) or the `view` a piece sets. Everything inside (thumbnails, titles, labels,
// connectors) shares that one scale, as in Fleet; cables keep 1.5 px on screen. Dragging
// the canvas pans it, in both axes, until at most `panSlack` of empty canvas shows beside
// the flow. The rest is opt-in: zoom, clicks that select nodes, outputs that drag cables,
// the +'s menu and the properties panel. The node navigator (top left) and the + (bottom right) float over it at 1x and
// stay put while panning.
export function FlowCanvas({
  flow,
  renderScreen,
  view,
  selectedId = null,
  onSelectNode,
  onCanvasClick,
  connectable,
  onConnect,
  grow,
  addMenu,
  panel,
  zoomable = false,
}: FlowCanvasProps) {
  const canvasRef = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState<{ width: number; height: number } | null>(null)
  // Where the flow's origin is on screen; null until the first drag: the first view.
  const [pan, setPan] = useState<Pan | null>(null)
  const drag = useRef<Drag | null>(null)
  const [dragging, setDragging] = useState(false)
  const [wire, setWire] = useState<Wire | null>(null)
  // A multiple of the first view's scale.
  const [zoom, setZoom] = useState(1)

  // The frame is fixed, so measuring once is enough.
  useLayoutEffect(() => {
    const { clientWidth, clientHeight } = canvasRef.current!
    setSize({ width: clientWidth, height: clientHeight })
  }, [])

  const bounds = flowBounds(flow.nodes)
  const byId = new Map(flow.nodes.map((node) => [node.id, node]))
  const fresh = new Set(grow?.ids)
  const cables = flow.edges.map((edge) => {
    const from = outputPort(byId.get(edge.from)!)
    const to = inputPort(byId.get(edge.to)!)
    return { edge, from, to, fresh: fresh.has(edge.from) && fresh.has(edge.to) }
  })

  let baseScale = 1
  let first: Pan = { x: 0, y: 0 }
  if (size) {
    if (view) {
      baseScale = view.scale
      first = { x: size.width / 2 - view.center.x * baseScale, y: size.height / 2 - view.center.y * baseScale }
    } else {
      baseScale = (size.height - 2 * startMargin.y) / (bounds.bottom - bounds.top)
      first = {
        x: startMargin.x - bounds.left * baseScale,
        y: (size.height - (bounds.bottom - bounds.top) * baseScale) / 2 - bounds.top * baseScale,
      }
    }
  }
  const scale = baseScale * zoom
  // Each axis stops when `panSlack` of empty canvas shows past the flow's edge, at the
  // given scale.
  const clampAt = (s: number) => (p: Pan) => {
    if (!size) return p
    const limit = (value: number, canvas: number, start: number, end: number) => {
      const a = canvas - panSlack - end * s
      const b = panSlack - start * s
      return Math.min(Math.max(a, b), Math.max(Math.min(a, b), value))
    }
    return {
      x: limit(p.x, size.width, bounds.left, bounds.right),
      y: limit(p.y, size.height, bounds.top, bounds.bottom),
    }
  }
  const clamp = clampAt(scale)
  // Zoom only ever sets `pan`, so `first` (at zoom 1) is the view until a pan or a zoom.
  const at = pan ?? first

  // The wheel listener is native and not passive, to keep Chrome from zooming the page;
  // it reads the latest view from here.
  const latest = useRef({ at, zoom, baseScale, clampAt })
  latest.current = { at, zoom, baseScale, clampAt }
  useEffect(() => {
    if (!zoomable) return
    const canvas = canvasRef.current!
    function onWheel(event: WheelEvent) {
      // A trackpad pinch arrives as a wheel with ctrlKey.
      if (!event.ctrlKey && !event.metaKey) return
      event.preventDefault()
      const { at, zoom, baseScale, clampAt } = latest.current
      // A mouse notch is ~100, a pinch step a few units: cap it so both feel even.
      const step = Math.max(-40, Math.min(40, event.deltaY))
      const next = Math.min(zoomRange.max, Math.max(zoomRange.min, zoom * Math.exp(-step * 0.01)))
      // The canvas point under the cursor stays under it.
      const rect = canvas.getBoundingClientRect()
      const cursor = { x: event.clientX - rect.left, y: event.clientY - rect.top }
      const k = next / zoom
      setZoom(next)
      setPan(clampAt(baseScale * next)({ x: cursor.x - (cursor.x - at.x) * k, y: cursor.y - (cursor.y - at.y) * k }))
    }
    canvas.addEventListener('wheel', onWheel, { passive: false })
    return () => canvas.removeEventListener('wheel', onWheel)
  }, [zoomable])
  const content: CSSProperties | undefined = size
    ? ({
        transform: `translate(${at.x}px, ${at.y}px) scale(${scale})`,
        // 2 px on screen, for the selection outline.
        '--canvas-2px': `${2 / scale}px`,
      } as CSSProperties)
    : undefined

  // The pointer's position in canvas units.
  function toCanvas(event: PointerEvent): Point {
    const rect = canvasRef.current!.getBoundingClientRect()
    return { x: (event.clientX - rect.left - at.x) / scale, y: (event.clientY - rect.top - at.y) / scale }
  }

  // The input a cable from `from` would snap to at `point`, if any.
  function inputNear(from: string, point: Point) {
    const near = flow.nodes.find((node) => {
      if (node.kind === 'start' || !connectable?.to(from, node.id)) return false
      const port = inputPort(node)
      return Math.hypot(port.x - point.x, port.y - point.y) * scale <= portReach
    })
    return near?.id ?? null
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    const target = event.target as Element
    // The floating buttons, the panel and anything portaled out of the canvas (menus,
    // select lists) are not the canvas.
    if (
      event.button !== 0 ||
      !canvasRef.current!.contains(target) ||
      target.closest('button, [data-canvas-panel]')
    )
      return
    event.currentTarget.setPointerCapture(event.pointerId)
    const port = target.closest<HTMLElement>('[data-port="out"]')?.dataset.portNode
    if (port && connectable?.from(port)) {
      drag.current = { kind: 'cable', from: port }
      setWire({ from: port, to: toCanvas(event), target: null })
      return
    }
    const node = target.closest<HTMLElement>('[data-node-id]')?.dataset.nodeId
    // Connectors and cables don't count: a click on them keeps the selection.
    const on = node ? { node } : target.closest('[data-port], svg') ? 'other' : 'canvas'
    drag.current = { kind: 'pan', pointer: { x: event.clientX, y: event.clientY }, pan: at, on, moved: false }
    setDragging(true)
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const current = drag.current
    if (!current) return
    if (current.kind === 'cable') {
      const to = toCanvas(event)
      setWire({ from: current.from, to, target: inputNear(current.from, to) })
      return
    }
    const dx = event.clientX - current.pointer.x
    const dy = event.clientY - current.pointer.y
    if (!current.moved && Math.hypot(dx, dy) < clickSlop) return
    current.moved = true
    setPan(clamp({ x: current.pan.x + dx, y: current.pan.y + dy }))
  }

  function onPointerUp() {
    const current = drag.current
    onPointerCancel()
    if (!current) return
    if (current.kind === 'cable') {
      // Dropped away from an input, the cable just goes.
      if (wire?.target) onConnect?.(current.from, wire.target)
      return
    }
    if (current.moved) return
    if (current.on === 'canvas') onCanvasClick?.()
    else if (current.on !== 'other') onSelectNode?.(current.on.node)
  }

  function onPointerCancel() {
    drag.current = null
    setDragging(false)
    setWire(null)
  }

  // Nodes that just appeared, wrapped so they grow together from one point.
  const growing = (children: ReactNode) =>
    grow && (
      <div
        className="absolute top-0 left-0 ease-out motion-safe:animate-in motion-safe:duration-200 motion-safe:fade-in-0 motion-safe:zoom-in-50"
        style={{ transformOrigin: `${grow.origin.x}px ${grow.origin.y}px` }}
        onAnimationEnd={grow.onEnd}
      >
        {children}
      </div>
    )
  const renderNode = (node: FlowNode) => (
    <CanvasNode key={node.id} node={node} selected={node.id === selectedId} renderScreen={renderScreen} />
  )
  const renderCable = ({ edge, from, to }: (typeof cables)[number]) => (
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
  )
  // Connectors on top: inputs on the left, outputs on the right. Start has only an output
  // and End only an input.
  const renderConnectors = (node: FlowNode) => (
    <Fragment key={node.id}>
      {node.kind !== 'start' && (
        <Connector at={inputPort(node)} node={node.id} port="in" active={wire?.target === node.id} />
      )}
      {node.kind !== 'end' && (
        <Connector at={outputPort(node)} node={node.id} port="out" active={wire?.from === node.id} />
      )}
    </Fragment>
  )
  const subflows = flow.nodes.filter((node) => node.kind === 'subflow')
  const others = flow.nodes.filter((node) => node.kind !== 'subflow')
  const isFresh = (node: FlowNode) => fresh.has(node.id)

  const addButton = (
    <Button
      aria-label={t.fleet.canvas.addNode}
      // It moves aside with the panel's slide (250 ms, ease-out).
      className="group absolute size-10 cursor-default overflow-hidden rounded-full px-0 shadow-md transition-[right,bottom] duration-250 ease-out motion-reduce:transition-none"
      style={{
        ...addSpot[panel ? 'open' : 'closed'],
        backgroundImage: `linear-gradient(to top right, var(--color-sky-6), ${ADD_GRADIENT_END})`,
      }}
    >
      {/* A gradient can't transition, so the hover one fades in on top (150 ms). */}
      <span
        className="absolute inset-0 opacity-0 transition-opacity duration-150 group-hover:opacity-100"
        style={{ backgroundImage: `linear-gradient(to top right, ${ADD_HOVER_START}, ${ADD_HOVER_END})` }}
      />
      <PlusIcon size={20} className="relative" />
    </Button>
  )

  return (
    <div
      ref={canvasRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerCancel}
      className={cn(
        'relative min-h-0 flex-1 touch-none overflow-hidden bg-gray-1 bg-[radial-gradient(circle_at_1px_1px,var(--color-gray-3)_1px,transparent_0)] bg-size-[16px_16px] select-none',
        // Dragging a cable keeps the connector's crosshair.
        wire ? 'cursor-crosshair' : dragging ? 'cursor-grabbing' : 'cursor-grab',
      )}
    >
      {/* Hidden until measured, so it never shows at the wrong scale. */}
      <div className="absolute top-0 left-0 origin-top-left" style={{ ...content, visibility: size ? undefined : 'hidden' }}>
        {/* Subflows first: their nodes and cables draw over them. */}
        {subflows.filter((node) => !isFresh(node)).map(renderNode)}
        {growing(subflows.filter(isFresh).map(renderNode))}
        <svg className="absolute top-0 left-0 overflow-visible" width={1} height={1} aria-hidden>
          {cables.filter((cable) => !cable.fresh).map(renderCable)}
          {wire && (
            <path
              d={cablePath(outputPort(byId.get(wire.from)!), wire.target ? inputPort(byId.get(wire.target)!) : wire.to)}
              fill="none"
              // Pressed: gray 7 (fleet.md §3.3).
              className="stroke-gray-7"
              strokeWidth={1.5 / scale}
            />
          )}
        </svg>
        {growing(
          <svg className="absolute top-0 left-0 overflow-visible" width={1} height={1} aria-hidden>
            {cables.filter((cable) => cable.fresh).map(renderCable)}
          </svg>,
        )}
        {others.filter((node) => !isFresh(node)).map(renderNode)}
        {growing(others.filter(isFresh).map(renderNode))}
        {cables.map(
          ({ edge, from, to }) =>
            edge.condition && (
              <ConditionLabel key={`${edge.from}-${edge.to}`} at={cableMiddle(from, to)}>
                {edge.condition}
              </ConditionLabel>
            ),
        )}
        {flow.nodes.filter((node) => !isFresh(node)).map(renderConnectors)}
        {growing(flow.nodes.filter(isFresh).map(renderConnectors))}
      </div>
      <Button
        variant="secondary"
        aria-label={t.fleet.canvas.navigator}
        className="absolute top-3 left-3 w-8 cursor-default px-0 shadow-sm"
      >
        <TreeViewIcon size={16} className="text-gray-7" />
      </Button>
      {addMenu ? (
        <Popover open={addMenu.open} onOpenChange={addMenu.onOpenChange}>
          <PopoverTrigger asChild>{addButton}</PopoverTrigger>
          <PopoverContent
            side="left"
            align="end"
            sideOffset={8}
            // No focus moves, so no ring shows in the take.
            onOpenAutoFocus={(event) => event.preventDefault()}
            onCloseAutoFocus={(event) => event.preventDefault()}
            className="p-1"
          >
            {addMenu.content}
          </PopoverContent>
        </Popover>
      ) : (
        addButton
      )}
      {panel && (
        <div
          data-canvas-panel
          className="absolute top-2 right-2 bottom-2 flex ease-out motion-safe:animate-in motion-safe:duration-250 motion-safe:fade-in-50 motion-safe:slide-in-from-right"
          style={{ width: panelWidth }}
        >
          {panel}
        </div>
      )}
    </div>
  )
}

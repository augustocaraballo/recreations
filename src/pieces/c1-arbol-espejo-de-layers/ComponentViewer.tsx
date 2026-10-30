import { DesktopIcon, DeviceMobileIcon, DeviceTabletIcon } from '@phosphor-icons/react'
import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { BankScope } from '@/bank/BankScope'
import { Scaled, screenSize } from '@/bank/Scaled'
import { ScreenRegister } from '@/bank/screens'
import type { TreeNode } from '@/data/fleet'
import { t } from '@/i18n'
import { SegmentedControl } from '@/system/SegmentedControl'

// The screen's width in the viewer: the 392 px between the tree (240) and the panel (288),
// less 12 at each side (×0.2875, 368 × 230).
const screenWidth = 368
const screenHeight = (screenSize.height * screenWidth) / screenSize.width

type Rect = { left: number; top: number; width: number; height: number }

type ComponentViewerProps = {
  root: TreeNode
  selectedId: string
  hoveredId: string | null
}

// The screen at scale on gray 2, with a 40 px header of its own: its name and the device
// control (drawn only). The selected node gets a royal 5 outline of 2 px; the node hovered
// in the tree, a royal 3 outline of 1 px.
export function ComponentViewer({ root, selectedId, hoveredId }: ComponentViewerProps) {
  const devices = t.fleet.flowView.variables.devices
  const rects = useNodeRects(root)

  return (
    <section className="flex min-w-0 flex-1 flex-col bg-gray-2">
      <div className="flex h-10 shrink-0 items-center justify-between border-b border-gray-3 bg-white px-4">
        <span className="text-label text-gray-7">{root.name}</span>
        <SegmentedControl
          compact
          activeKey="desktop"
          options={[
            { key: 'desktop', label: devices.desktop, icon: DesktopIcon },
            { key: 'tablet', label: devices.tablet, icon: DeviceTabletIcon },
            { key: 'mobile', label: devices.mobile, icon: DeviceMobileIcon },
          ]}
        />
      </div>
      <div className="flex flex-1 items-center justify-center">
        <div ref={rects.ref} className="relative shadow-md">
          <BankScope bank="norte">
            <Scaled width={screenWidth}>
              <ScreenRegister />
            </Scaled>
          </BankScope>
          {hoveredId && hoveredId !== selectedId && (
            <Outline rect={rects.of(hoveredId)} className="outline-1 outline-royal-3" />
          )}
          <Outline rect={rects.of(selectedId)} className="outline-2 outline-royal-5" />
        </div>
      </div>
    </section>
  )
}

// Drawn over the node's box, outside its edge so the node itself stays in view.
function Outline({ rect, className }: { rect: Rect | undefined; className: string }) {
  if (!rect) return null
  const style: CSSProperties = rect
  return <div className={`pointer-events-none absolute outline-solid ${className}`} style={style} />
}

// Each node's box in the scaled screen, measured from its data-node element and rounded to
// whole pixels for crisp lines. The root is the whole screen; a node with no element of its
// own (FormRegister) takes the union of its children.
function useNodeRects(root: TreeNode) {
  const ref = useRef<HTMLDivElement>(null)
  const [rects, setRects] = useState<Map<string, Rect>>(new Map())

  useLayoutEffect(() => {
    function measure() {
      const container = ref.current
      if (!container) return
      const origin = container.getBoundingClientRect()
      const found = new Map<string, Rect>()

      function visit(node: TreeNode): Rect | undefined {
        const childRects = (node.children ?? []).map(visit).filter((rect) => rect !== undefined)
        const element = container!.querySelector(`[data-node="${node.name}"]`)
        let rect: Rect | undefined
        if (node === root) rect = { left: 0, top: 0, width: screenWidth, height: Math.round(screenHeight) }
        else if (element) {
          const box = element.getBoundingClientRect()
          rect = round(box.left - origin.left, box.top - origin.top, box.right - origin.left, box.bottom - origin.top)
        } else if (childRects.length) {
          rect = round(
            Math.min(...childRects.map((r) => r.left)),
            Math.min(...childRects.map((r) => r.top)),
            Math.max(...childRects.map((r) => r.left + r.width)),
            Math.max(...childRects.map((r) => r.top + r.height)),
          )
        }
        if (rect) found.set(node.id, rect)
        return rect
      }

      visit(root)
      setRects(found)
    }

    measure()
    // The bank's fonts move the text; measure again once they are in.
    document.fonts.ready.then(measure)
  }, [root])

  return { ref, of: (id: string) => rects.get(id) }
}

function round(left: number, top: number, right: number, bottom: number): Rect {
  const l = Math.round(left)
  const tp = Math.round(top)
  return { left: l, top: tp, width: Math.round(right) - l, height: Math.round(bottom) - tp }
}

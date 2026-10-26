import type { FlowNode } from '@/data/fleet'

// Node sizes in canvas units (fleet.md §3.1). A screen node is its title row and, 8
// below, the thumbnail: the bank screen at 240 × 150 (1280 × 800 scaled down).
export const screenSize = { width: 240, thumbHeight: 150, titleHeight: 20, gap: 8 }
export const terminalSize = { width: 96, height: 40 }
// The decision's diamond fills a 64 box (its diagonal); the action's square is 0.75 of
// that, so both weigh the same.
export const decisionSize = 64
export const actionSize = 48
// 14, big enough to hit with the cursor.
export const connectorSize = 14

type Box = { left: number; top: number; right: number; bottom: number }

// The node's box; its connectors sit on `cy`, at the left and right edges.
export function nodeBox(node: FlowNode): Box {
  switch (node.kind) {
    case 'screen':
    case 'empty': {
      // Connectors at the middle of the thumbnail.
      const top = node.cy - screenSize.titleHeight - screenSize.gap - screenSize.thumbHeight / 2
      const bottom = top + screenSize.titleHeight + screenSize.gap + screenSize.thumbHeight
      return { left: node.x, top, right: node.x + screenSize.width, bottom }
    }
    case 'start':
    case 'end':
      return box(node.x, node.cy, terminalSize.width, terminalSize.height)
    case 'decision':
      return box(node.x, node.cy, decisionSize, decisionSize)
    case 'action':
      return box(node.x, node.cy, actionSize, actionSize)
    case 'subflow':
      return { left: node.x, top: node.top, right: node.x + node.width, bottom: node.top + node.height }
  }
}

function box(x: number, cy: number, width: number, height: number): Box {
  return { left: x, top: cy - height / 2, right: x + width, bottom: cy + height / 2 }
}

export type Point = { x: number; y: number }

export function inputPort(node: FlowNode): Point {
  return { x: nodeBox(node).left, y: node.cy }
}

export function outputPort(node: FlowNode): Point {
  return { x: nodeBox(node).right, y: node.cy }
}

// The area all nodes cover, which the canvas fits to its size.
export function flowBounds(nodes: FlowNode[]): Box {
  const boxes = nodes.map(nodeBox)
  return {
    left: Math.min(...boxes.map((b) => b.left)),
    top: Math.min(...boxes.map((b) => b.top)),
    right: Math.max(...boxes.map((b) => b.right)),
    bottom: Math.max(...boxes.map((b) => b.bottom)),
  }
}

// A curved cable: leaves the output and enters the input horizontally, an even S.
export function cablePath(from: Point, to: Point): string {
  const handle = Math.max((to.x - from.x) / 2, 24)
  return `M ${from.x} ${from.y} C ${from.x + handle} ${from.y} ${to.x - handle} ${to.y} ${to.x} ${to.y}`
}

// Where a condition label sits: the middle of the cable.
export function cableMiddle(from: Point, to: Point): Point {
  return { x: (from.x + to.x) / 2, y: (from.y + to.y) / 2 }
}

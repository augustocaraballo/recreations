import { CaretDownIcon, CaretRightIcon, SquareIcon } from '@phosphor-icons/react'
import type { TreeNode } from '@/data/fleet'
import { typeIcons } from '@/system/ComponentList'
import { cn } from '@/system/lib/utils'

// A node's type icon (fleet.md §2): components in royal 5; a node that is not a component
// (a container, a text), a gray 4 square.
export function NodeIcon({ node, size }: { node: TreeNode; size: number }) {
  if (node.type === 'node') return <SquareIcon size={size} className="shrink-0 text-gray-4" />
  const TypeIcon = typeIcons[node.type]
  return <TypeIcon size={size} className="shrink-0 text-royal-5" />
}

type NodeTreeProps = {
  root: TreeNode
  selectedId: string
  onSelect: (node: TreeNode) => void
  onHover: (id: string | null) => void
}

// The layers of the screen's Figma file, as rows of the full-width list (DESIGN.md › Lista
// de ítems a todo el ancho) at 28 px, with 13 px text and 12 px of indent per level, so the
// tree fits in 240 px. Every node is selectable;
// the chevrons are drawn only (the Basics stay collapsed).
export function NodeTree({ root, selectedId, onSelect, onHover }: NodeTreeProps) {
  return (
    <ul className="flex w-60 shrink-0 flex-col border-r border-gray-3 bg-white p-2" onMouseLeave={() => onHover(null)}>
      <Rows node={root} depth={0} selectedId={selectedId} onSelect={onSelect} onHover={onHover} />
    </ul>
  )
}

function Rows({ node, depth, ...props }: Omit<NodeTreeProps, 'root'> & { node: TreeNode; depth: number }) {
  const { selectedId, onSelect, onHover } = props
  const hasChildren = node.collapsed || Boolean(node.children?.length)
  const Chevron = node.collapsed ? CaretRightIcon : CaretDownIcon
  const selected = node.id === selectedId

  return (
    <>
      <li>
        <button
          type="button"
          onClick={() => onSelect(node)}
          onMouseEnter={() => onHover(node.id)}
          className={cn(
            'flex h-7 w-full items-center gap-1 rounded-sm pr-4 text-left text-caption outline-none focus-visible:ring-2 focus-visible:ring-sky-5',
            selected ? 'bg-sky-1 text-gray-9' : 'text-gray-8 hover:bg-gray-1',
          )}
          style={{ paddingLeft: 12 + depth * 12 }}
        >
          <span className="flex w-4 shrink-0 text-gray-5">{hasChildren && <Chevron size={16} />}</span>
          <span className="flex min-w-0 items-center gap-2">
            <NodeIcon node={node} size={16} />
            <span className="truncate">{node.name}</span>
          </span>
        </button>
      </li>
      {!node.collapsed &&
        node.children?.map((child) => <Rows key={child.id} node={child} depth={depth + 1} {...props} />)}
    </>
  )
}

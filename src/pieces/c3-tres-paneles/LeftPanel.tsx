import {
  closestCenter,
  DndContext,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type Modifier,
} from '@dnd-kit/core'
import { arrayMove, SortableContext, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { DotsSixVerticalIcon, MagnifyingGlassIcon, PlusIcon, TrashIcon } from '@phosphor-icons/react'
import { listColumnKeys, type ListColumnId } from '@/data/backoffice'
import { t } from '@/i18n'
import { cn } from '@/system/lib/utils'
import { Button } from '@/system/ui/button'
import { Input } from '@/system/ui/input'

// The configurator's left panel (backoffice.md §3) on the Columns tab. Only the list
// works: drag to reorder and click to select. Search, tabs, + and trash are drawn.

type LeftPanelProps = {
  order: ListColumnId[]
  selected: ListColumnId | null
  onReorder: (order: ListColumnId[]) => void
  onSelect: (column: ListColumnId) => void
}

// Items move only up and down, like layers in Figma.
const verticalOnly: Modifier = ({ transform }) => ({ ...transform, x: 0 })

export function LeftPanel({ order, selected, onReorder, onSelect }: LeftPanelProps) {
  const cf = t.backoffice.configurator
  // A drag starts after 4 px, so a click still selects.
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 4 } }))

  function handleDragEnd({ active, over }: DragEndEvent) {
    if (!over || active.id === over.id) return
    onReorder(arrayMove(order, order.indexOf(active.id as ListColumnId), order.indexOf(over.id as ListColumnId)))
  }

  return (
    <aside className="flex w-60 shrink-0 flex-col border-r border-gray-3 bg-white">
      <div className="flex flex-col gap-3 px-3 pt-3">
        <div className="relative">
          <MagnifyingGlassIcon size={16} className="absolute top-2 left-3 text-gray-5" />
          <Input placeholder={cf.search} readOnly className="pl-9" />
        </div>
        <div className="flex items-center justify-between border-b border-gray-3">
          <div className="flex gap-4">
            <Tab label={cf.filters} />
            <Tab label={cf.columns} active />
          </div>
          <Button variant="secondary" className="mb-1 w-8 px-0">
            <PlusIcon size={16} className="text-gray-7" />
          </Button>
        </div>
      </div>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        modifiers={[verticalOnly]}
        onDragEnd={handleDragEnd}
      >
        <SortableContext items={order} strategy={verticalListSortingStrategy}>
          <ul className="flex flex-col gap-0.5 p-1">
            {order.map((column, index) => (
              <ColumnItem
                key={column}
                column={column}
                position={index + 1}
                selected={column === selected}
                onSelect={onSelect}
              />
            ))}
          </ul>
        </SortableContext>
      </DndContext>
    </aside>
  )
}

function Tab({ label, active = false }: { label: string; active?: boolean }) {
  return (
    <button
      className={cn(
        '-mb-px h-10 border-b-2 text-body',
        active ? 'border-royal-5 font-semibold text-royal-5' : 'border-transparent text-gray-7 hover:text-royal-6',
      )}
    >
      {label}
    </button>
  )
}

type ColumnItemProps = {
  column: ListColumnId
  position: number
  selected: boolean
  onSelect: (column: ListColumnId) => void
}

function ColumnItem({ column, position, selected, onSelect }: ColumnItemProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: column })

  return (
    <li
      ref={setNodeRef}
      style={{ transform: transform ? `translate3d(0, ${transform.y}px, 0)` : undefined, transition }}
      className={cn(
        'group flex h-8 cursor-default items-center gap-1.5 rounded-sm px-2 text-body outline-none',
        selected ? 'bg-sky-1 text-gray-9' : 'text-gray-8 hover:bg-gray-1',
        isDragging && 'relative z-10 bg-white shadow-sm',
      )}
      onClick={() => onSelect(column)}
      {...attributes}
      {...listeners}
    >
      <DotsSixVerticalIcon
        size={16}
        className={cn('shrink-0 text-gray-5', isDragging ? 'visible' : 'invisible group-hover:visible')}
      />
      <span className="min-w-0 flex-1 truncate">
        <span className="text-gray-5">#{position}</span> {listColumnKeys[column].join(', ')}
      </span>
      <TrashIcon
        size={16}
        className={cn('shrink-0 text-gray-7', isDragging ? 'invisible' : 'invisible group-hover:visible')}
      />
    </li>
  )
}

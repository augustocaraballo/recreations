import {
  ArrowSquareOutIcon,
  ArrowsOutIcon,
  BrowserIcon,
  DiamondIcon,
  DiamondsFourIcon,
  DotsThreeVerticalIcon,
  FlowArrowIcon,
  MagnifyingGlassIcon,
  PlusIcon,
  type Icon,
} from '@phosphor-icons/react'
import type { ReactNode } from 'react'
import type { ScreenName } from '@/bank/screens'
import type { BankId } from '@/data/app-banco'
import type { ComponentType, ComponentVersion, FleetComponent } from '@/data/fleet'
import { formatDate, formatDateTime, t } from '@/i18n'
import { Badge } from '@/system/Badge'
import { FilterButton } from '@/system/FilterButton'
import { SegmentedControl } from '@/system/SegmentedControl'
import { TemplateIcon } from '@/system/TemplateIcon'
import { Button } from '@/system/ui/button'
import { Input } from '@/system/ui/input'

// The thumbnail's width: a 1280 × 800 screen at 0.2375, so 304 × 190, tall enough for
// three 40 px versions and "Ver más" beside it.
export const thumbnailWidth = 304
const visibleVersions = 3

// Type icons (fleet.md §2).
export const typeIcons: Record<ComponentType, Icon> = {
  flow: FlowArrowIcon,
  screen: BrowserIcon,
  composite: DiamondsFourIcon,
  basic: DiamondIcon,
}

// A component version's number, in blue: sky 1 with sky 7 text (fleet.md, Componentes).
export function VersionBadge({ number }: { number: string }) {
  return (
    <Badge color="sky" emphasis="subtle" className="text-sky-7">
      {number}
    </Badge>
  )
}

type ComponentListProps = {
  components: FleetComponent[]
  // Draws a bank screen at thumbnailWidth; system/ doesn't reach into bank/.
  renderScreen: (screen: ScreenName, bank: BankId) => ReactNode
  onCreate?: () => void
  // The open button of a version row; without it the button is drawn only.
  onOpenVersion?: (componentId: string, version: string) => void
}

// Fleet's Componentes view (pieces/c1-modal-instanciar.md, round 1): a top-level view, so
// no back button. The title with UI · Figma and Crear componente on the right, filters
// that don't open 16 px below, and the cards, which scroll if they don't fit. Fills main.
export function ComponentList({ components, renderScreen, onCreate, onOpenVersion }: ComponentListProps) {
  const list = t.fleet.componentList

  return (
    <div className="flex h-full flex-col">
      <div className="flex shrink-0 items-center gap-3">
        <h1 className="flex-1 text-heading-lg text-gray-9">{list.title}</h1>
        <SegmentedControl
          activeKey="ui"
          options={[
            { key: 'ui', label: list.modes.ui },
            { key: 'figma', label: list.modes.figma },
          ]}
        />
        <Button onClick={onCreate}>
          <PlusIcon size={16} />
          {list.create}
        </Button>
      </div>
      <div className="mt-4 flex shrink-0 gap-2">
        <div className="relative w-60">
          <MagnifyingGlassIcon size={16} className="absolute top-2 left-3 text-gray-7" />
          <Input placeholder={list.search} className="pl-9" />
        </div>
        <FilterButton label={list.type} />
        <FilterButton label={list.sortBy} />
      </div>
      <div className="mt-4 flex min-h-0 flex-col gap-3 overflow-y-auto">
        {components.map((component) => (
          <ComponentCard
            key={component.id}
            component={component}
            renderScreen={renderScreen}
            onOpenVersion={onOpenVersion}
          />
        ))}
      </div>
    </div>
  )
}

const statusDots = { published: 'bg-green-5', pending: 'bg-yellow-5' }

// No actions on the card itself. On top, a strip with the type icon, the name and the
// dates; below, the latest version's thumbnail edge to edge on the left and the versions on
// gray 1 on the right.
function ComponentCard({
  component,
  renderScreen,
  onOpenVersion,
}: {
  component: FleetComponent
  renderScreen: ComponentListProps['renderScreen']
  onOpenVersion: ComponentListProps['onOpenVersion']
}) {
  const list = t.fleet.componentList
  const TypeIcon = typeIcons[component.type]
  const name = 'key' in component.name ? t.fleet.componentNames[component.name.key] : component.name.id

  return (
    <div className="flex shrink-0 flex-col overflow-hidden rounded-md border border-gray-3 bg-white">
      <div className="flex flex-col gap-1 border-b border-gray-3 p-4">
        <div className="flex items-center gap-2 text-heading-sm text-gray-9">
          {component.template ? <TemplateIcon /> : <TypeIcon size={16} className="shrink-0 text-royal-5" />}
          {name}
        </div>
        <span className="text-caption text-gray-7 tabular-nums">
          {list.dates
            .replace('{created}', formatDate(component.created))
            .replace('{updated}', formatDate(component.updated))}
        </span>
      </div>
      <div className="flex">
        <div className="relative shrink-0">
          {renderScreen(component.thumbnail.screen, component.thumbnail.bank)}
          {/* Would open the image in a large modal: drawn only. */}
          <Button
            variant="secondary"
            aria-label={list.expandThumbnail}
            className="absolute right-2 bottom-2 w-8 px-0"
          >
            <ArrowsOutIcon size={16} className="text-gray-7" />
          </Button>
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-2 bg-gray-1 p-3">
          {component.versions.slice(0, visibleVersions).map((version) => (
            <VersionRow
              key={version.number}
              version={version}
              onOpen={onOpenVersion && (() => onOpenVersion(component.id, version.number))}
            />
          ))}
          {component.more && (
            // Almost a link: royal, no border. Drawn only.
            <button className="self-start px-1 text-body text-royal-5 hover:text-royal-6">{list.showMore}</button>
          )}
        </div>
      </div>
    </div>
  )
}

// Number badge · status dot (its text would be a tooltip, not built) · date; on the right,
// go to Settings and the actions, secondary 32 × 32, 8 px apart. Only open works, and only
// when the list is given onOpenVersion.
function VersionRow({ version, onOpen }: { version: ComponentVersion; onOpen?: () => void }) {
  const list = t.fleet.componentList

  return (
    <div className="flex h-10 shrink-0 items-center gap-2 rounded-sm bg-white pr-1 pl-3">
      <VersionBadge number={version.number} />
      <span className={`size-2 shrink-0 rounded-full ${statusDots[version.status]}`} />
      <span className="flex-1 truncate text-caption text-gray-7 tabular-nums">
        {list.versionUpdated.replace('{date}', formatDateTime(version.date, version.time))}
      </span>
      <Button variant="secondary" aria-label={list.openSettings} className="w-8 px-0" onClick={onOpen}>
        <ArrowSquareOutIcon size={16} className="text-gray-7" />
      </Button>
      <Button variant="secondary" aria-label={list.actions} className="w-8 px-0">
        <DotsThreeVerticalIcon size={16} className="text-gray-7" />
      </Button>
    </div>
  )
}

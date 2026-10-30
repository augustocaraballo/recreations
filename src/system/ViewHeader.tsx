import { ArrowLeftIcon, type Icon } from '@phosphor-icons/react'
import type { ReactNode } from 'react'
import { cn } from '@/system/lib/utils'
import { Button } from '@/system/ui/button'

type ViewHeaderProps = {
  title: string
  // A named component's type icon (DESIGN.md › Íconos), 20 px in royal 5.
  icon?: Icon
  // Right after the title, 8 px apart: a component's version badge.
  badge?: ReactNode
  // The controls on the right: segmented control, primary button.
  children?: ReactNode
  // A lower header (44 px): 28 px back button, for a view that needs the height. The
  // controls inside should be compact too. The default stays as it is.
  compact?: boolean
}

// DESIGN.md › Cabecera de la vista: across main, 8 px above and below and 16 at the sides,
// with a gray 3 bottom border. Back button (drawn only), then the title in heading.md; the
// controls go on the right, 8 px apart.
export function ViewHeader({ title, icon: TitleIcon, badge, children, compact = false }: ViewHeaderProps) {
  return (
    <div className="flex shrink-0 items-center gap-2 border-b border-gray-3 px-4 py-2">
      <Button variant="secondary" className={cn('mr-1 w-8 px-0', compact && 'h-7 w-7')}>
        <ArrowLeftIcon size={16} className="text-gray-7" />
      </Button>
      <h1 className="flex flex-1 items-center gap-2 text-heading-md text-gray-9">
        {TitleIcon && <TitleIcon size={20} className="shrink-0 text-royal-5" />}
        {title}
        {badge}
      </h1>
      {children}
    </div>
  )
}

import type { ReactNode } from 'react'
import { cn } from '@/system/lib/utils'

type AppShellProps = {
  header: ReactNode
  sidebar: ReactNode
  // Configurators only (backoffice.md §1): left panel before main; the right panel floats
  // over main and positions itself.
  leftPanel?: ReactNode
  rightPanel?: ReactNode
  // Replaces main's 24 px padding, for a view that lays out its own edges.
  mainClassName?: string
  children: ReactNode
}

// Header on top; below, sidebar and main side by side. Fills the sheet.
export function AppShell({ header, sidebar, leftPanel, rightPanel, mainClassName, children }: AppShellProps) {
  return (
    <div className="flex min-h-0 min-w-0 flex-1 flex-col">
      {header}
      {/* Relative, so a floating right panel can anchor to it. min-h-0: content taller than
          the sheet (a long list) scrolls or clips inside main instead of stretching it. */}
      <div className="relative flex min-h-0 flex-1">
        {sidebar}
        {leftPanel}
        {/* Clips what doesn't fit, such as a table wider than main. */}
        <main className={cn('min-w-0 flex-1 overflow-hidden p-6', mainClassName)}>{children}</main>
        {rightPanel}
      </div>
    </div>
  )
}

import type { ReactNode } from 'react'

type AppShellProps = {
  header: ReactNode
  sidebar: ReactNode
  // Configurators only (backoffice.md §1): left panel before main; the right panel floats
  // over main and positions itself.
  leftPanel?: ReactNode
  rightPanel?: ReactNode
  children: ReactNode
}

// Header on top; below, sidebar and main side by side. Fills the sheet.
export function AppShell({ header, sidebar, leftPanel, rightPanel, children }: AppShellProps) {
  return (
    <div className="flex min-w-0 flex-1 flex-col">
      {header}
      {/* Relative, so a floating right panel can anchor to it. */}
      <div className="relative flex flex-1">
        {sidebar}
        {leftPanel}
        {/* Clips what doesn't fit, such as a table wider than main. */}
        <main className="min-w-0 flex-1 overflow-hidden p-6">{children}</main>
        {rightPanel}
      </div>
    </div>
  )
}

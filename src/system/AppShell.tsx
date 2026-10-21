import type { ReactNode } from 'react'

type AppShellProps = {
  header: ReactNode
  sidebar: ReactNode
  children: ReactNode
}

// Header on top; below, sidebar and main side by side. Fills the sheet.
export function AppShell({ header, sidebar, children }: AppShellProps) {
  return (
    <div className="flex min-w-0 flex-1 flex-col">
      {header}
      <div className="flex flex-1">
        {sidebar}
        <main className="min-w-0 flex-1 p-6">{children}</main>
      </div>
    </div>
  )
}

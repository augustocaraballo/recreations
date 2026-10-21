import type { Icon } from '@phosphor-icons/react'
import { ChileFlag } from '@/system/ChileFlag'

type AppHeaderProps = {
  // The product's icon, which is the whole fictional logo (DESIGN.md › Header de la app).
  logo: Icon
  product: string
  initials: string
  bank: string
}

export function AppHeader({ logo: LogoIcon, product, initials, bank }: AppHeaderProps) {
  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b border-gray-3 bg-white px-6">
      <div className="flex items-center gap-2">
        <LogoIcon size={24} weight="bold" className="text-royal-5" />
        <span className="text-heading-md text-gray-9">{product}</span>
      </div>
      <div className="flex items-center gap-3">
        <span className="flex size-8 items-center justify-center rounded-full bg-royal-5 text-label text-white">
          {initials}
        </span>
        <span className="text-body text-gray-8">{bank}</span>
        <ChileFlag />
      </div>
    </header>
  )
}

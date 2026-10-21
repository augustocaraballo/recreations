import { useState, type ReactNode } from 'react'
import { PortalContainerContext } from '@/system/lib/portal'

type FrameProps = {
  height: number
  children: ReactNode
}

// The blue field (1040 px wide) with the white sheet entering 32 px from the top and
// left, and running off the right and bottom edges. Popovers portal into the sheet;
// `contain: paint` makes it their containing block, so they are clipped with it.
export function Frame({ height, children }: FrameProps) {
  const [sheet, setSheet] = useState<HTMLDivElement | null>(null)

  return (
    <div data-frame className="relative w-[1040px] overflow-hidden bg-field" style={{ height }}>
      <div
        ref={setSheet}
        className="absolute top-8 left-8 flex min-h-[calc(100%-16px)] w-[calc(100%-16px)] overflow-hidden rounded-lg bg-white shadow-xl [contain:paint]"
      >
        <PortalContainerContext value={sheet}>{children}</PortalContainerContext>
      </div>
    </div>
  )
}

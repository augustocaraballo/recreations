import { useState, type ReactNode } from 'react'
import { PortalContainerContext } from '@/system/lib/portal'

type FrameProps = {
  height: number
  // 'sheet': the work view, cropped. 'loose': one component in place of the sheet.
  variant?: 'sheet' | 'loose'
  children: ReactNode
}

// The blue field (1040 px wide) with the white sheet entering 32 px from the top and
// left, and running off the right and bottom edges. Popovers portal into the sheet;
// `contain: paint` makes it their containing block, so they are clipped with it.
// A loose component takes the sheet's place: centered, the same top margin and top
// radius, cut by the bottom edge, with no shadow.
export function Frame({ height, variant = 'sheet', children }: FrameProps) {
  const [sheet, setSheet] = useState<HTMLDivElement | null>(null)

  return (
    <div data-frame className="relative w-[1040px] overflow-hidden bg-field" style={{ height }}>
      {variant === 'sheet' ? (
        <div
          ref={setSheet}
          className="absolute top-8 left-8 flex min-h-[calc(100%-16px)] w-[calc(100%-16px)] overflow-hidden rounded-lg bg-white shadow-xl [contain:paint]"
        >
          <PortalContainerContext value={sheet}>{children}</PortalContainerContext>
        </div>
      ) : (
        <div className="absolute inset-x-0 top-8 bottom-0 flex justify-center">
          <div ref={setSheet} className="flex overflow-hidden rounded-t-lg bg-white [contain:paint]">
            <PortalContainerContext value={sheet}>{children}</PortalContainerContext>
          </div>
        </div>
      )}
    </div>
  )
}

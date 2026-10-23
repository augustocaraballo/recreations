import { useState, type ReactNode } from 'react'
import { PortalContainerContext } from '@/system/lib/portal'

type FrameProps = {
  height: number
  // 'sheet': the work view, cropped. 'loose': one component in place of the sheet.
  variant?: 'sheet' | 'loose'
  children: ReactNode
}

// The blue field (1040 px wide) with the white sheet centered: 32 px of blue above and
// on both sides, top corners rounded, running off the bottom edge. Popovers portal into
// the sheet; `contain: paint` makes it their containing block, so they are clipped with
// it. A loose component takes the sheet's place: centered, the same top margin and top
// radius, cut by the bottom edge, with no shadow. `overflow-clip`, not hidden: focusing a
// field must not scroll the frame to show the 16 px of sheet below its edge.
export function Frame({ height, variant = 'sheet', children }: FrameProps) {
  const [sheet, setSheet] = useState<HTMLDivElement | null>(null)

  return (
    <div data-frame className="relative w-[1040px] overflow-clip bg-field" style={{ height }}>
      {variant === 'sheet' ? (
        <div
          ref={setSheet}
          className="absolute inset-x-8 top-8 flex min-h-[calc(100%-16px)] overflow-hidden rounded-t-lg bg-white shadow-xl [contain:paint]"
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

import { useState, type ReactNode } from 'react'
import { PortalContainerContext } from '@/system/lib/portal'

type FrameProps = {
  // Required for 'sheet' and 'loose'; a bare frame grows with its content.
  height?: number
  // 1040, or 1280 for the panoramic exception (DESIGN.md).
  width?: number
  // 'sheet': the work view, cropped. 'loose': one component in place of the sheet.
  // 'field': a comparison sheet, straight on the field with no sheet; the piece sets its
  // own padding. 'bare': a review page that is not exported (base-app-banco), with no
  // field or sheet. 'plain': only the content, edge to edge, with no field, sheet or
  // padding (the covers of c1-portadas).
  variant?: 'sheet' | 'loose' | 'field' | 'bare' | 'plain'
  children: ReactNode
}

// The blue field (1040 px wide, or 1280 panoramic) with the white sheet centered: 32 px of blue above and
// on both sides, top corners rounded, running off the bottom edge. Popovers portal into
// the sheet; `contain: paint` makes it their containing block, so they are clipped with
// it. A loose component takes the sheet's place: centered, the same top margin and top
// radius, cut by the bottom edge, with no shadow. `overflow-clip`, not hidden: focusing a
// field must not scroll the frame to show the 16 px of sheet below its edge.
export function Frame({ height, width = 1040, variant = 'sheet', children }: FrameProps) {
  const [sheet, setSheet] = useState<HTMLDivElement | null>(null)

  if (variant === 'bare') {
    return (
      <div data-frame className="bg-gray-2 p-8">
        {children}
      </div>
    )
  }

  if (variant === 'plain') {
    return (
      <div data-frame className="flex">
        {children}
      </div>
    )
  }

  if (variant === 'field') {
    return (
      <div data-frame className="overflow-clip bg-field" style={{ width, height }}>
        {children}
      </div>
    )
  }

  return (
    <div data-frame className="relative overflow-clip bg-field" style={{ width, height }}>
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

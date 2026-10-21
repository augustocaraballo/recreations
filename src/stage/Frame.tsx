import type { ReactNode } from 'react'

type FrameProps = {
  height: number
  children: ReactNode
}

// The blue field (1040 px wide) with the white sheet entering 32 px from the top and
// left, and running off the right and bottom edges.
export function Frame({ height, children }: FrameProps) {
  return (
    <div data-frame className="relative w-[1040px] overflow-hidden bg-field" style={{ height }}>
      <div className="absolute top-8 left-8 min-h-[calc(100%-16px)] min-w-[calc(100%-16px)] overflow-hidden rounded-lg bg-white shadow-xl">
        {children}
      </div>
    </div>
  )
}

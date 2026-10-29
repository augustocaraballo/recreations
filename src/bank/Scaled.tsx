import type { ReactNode } from 'react'

// Every screen of the app is drawn at its real size (app-banco.md §2).
export const screenSize = { width: 1280, height: 800 }

// A part of the screen, in its own 1280 × 800 px.
type Crop = { x: number; y: number; width: number; height: number }

type ScaledProps = {
  // Width in px of the scaled screen (or of its crop); without it the screen shows at 1x.
  width?: number
  // Show only this part of the screen; `width` then scales the crop, not the whole screen.
  crop?: Crop
  children: ReactNode
}

// Shows a screen at 1x or scaled down, without changing anything inside it. `transform`
// does not change the space an element takes, so the outer box is sized to the scaled
// width and height: a canvas node or a gallery card lays out around the real footprint.
// Scaled, the screen takes no clicks or focus: on the canvas the click is the node's.
export function Scaled({ width, crop, children }: ScaledProps) {
  if (width === undefined) return children

  const { x, y, width: cropWidth, height: cropHeight } = crop ?? { x: 0, y: 0, ...screenSize }
  const scale = width / cropWidth
  return (
    <div
      inert
      className="pointer-events-none shrink-0 overflow-hidden"
      style={{ width, height: cropHeight * scale }}
    >
      <div
        className="origin-top-left"
        style={{ ...screenSize, transform: `scale(${scale}) translate(${-x}px, ${-y}px)` }}
      >
        {children}
      </div>
    </div>
  )
}

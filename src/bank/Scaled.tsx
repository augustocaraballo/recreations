import type { ReactNode } from 'react'

// Every screen of the app is drawn at its real size (app-banco.md §2).
export const screenSize = { width: 1280, height: 800 }

type ScaledProps = {
  // Width in px of the scaled screen; without it the screen shows at 1x.
  width?: number
  children: ReactNode
}

// Shows a screen at 1x or scaled down, without changing anything inside it. `transform`
// does not change the space an element takes, so the outer box is sized to the scaled
// width and height: a canvas node or a gallery card lays out around the real footprint.
// Scaled, the screen takes no clicks or focus: on the canvas the click is the node's.
export function Scaled({ width, children }: ScaledProps) {
  if (width === undefined) return children

  const scale = width / screenSize.width
  return (
    <div
      inert
      className="pointer-events-none shrink-0 overflow-hidden"
      style={{ width, height: screenSize.height * scale }}
    >
      <div className="origin-top-left" style={{ ...screenSize, transform: `scale(${scale})` }}>
        {children}
      </div>
    </div>
  )
}

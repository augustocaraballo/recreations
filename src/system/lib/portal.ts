import { createContext, useContext } from 'react'

// The element popovers and menus portal into. The stage sets it to the sheet, so they
// are clipped by the frame like the rest of the interface.
export const PortalContainerContext = createContext<HTMLElement | null>(null)

export function usePortalContainer() {
  return useContext(PortalContainerContext) ?? undefined
}

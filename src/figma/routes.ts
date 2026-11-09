// The capture routes for the "Multibrand Design System" file: /figma/<Screen>?device=…
// (docs/figma-archivo-design-system.md §8). Kept apart from the screens so the router and
// the guide can list them without loading the screens' chunk.
export const figmaScreens = ['ScreenRegister', 'ScreenOtp', 'ScreenEvaluation'] as const
export const devices = ['desktop', 'tablet', 'mobile'] as const

export type FigmaScreen = (typeof figmaScreens)[number]
export type Device = (typeof devices)[number]

export const isFigmaScreen = (name: string | undefined): name is FigmaScreen => figmaScreens.includes(name as FigmaScreen)
export const deviceOf = (value: string | null): Device => devices.find((d) => d === value) ?? 'desktop'
export const figmaUrl = (screen: FigmaScreen, device: Device) => `/figma/${screen}?device=${device}&rec=1`

// /figma/c1-espejo-fleet: Fleet's Variables tab with the `data` collection, alone, for
// Augusto to compose c1-espejo-de-variables in Figma (pieces/c1-espejo-de-variables.md).
export const fleetVariablesRoute = 'c1-espejo-fleet'

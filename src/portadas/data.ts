// Data for the covers (docs/portadas-assets.md). Always in English, as in the repo: keys,
// raw values and variable names.

// The c3 snippet: request a41f-90c2 of base A2 (src/data/backoffice.ts), in this order.
// `array` values print inside brackets.
export const snippet = [
  { key: 'requestId', value: 'a41f-90c2' },
  { key: 'applicantName', value: 'Panadería Los Almendros' },
  { key: 'applicantDocument', value: '76.482.193-9' },
  { key: 'product', value: 'capital_trabajo', array: true },
  { key: 'stage', value: 'evaluacion' },
  { key: 'state', value: 'activa' },
] as const

// The c2 floating values: the three that Cardinal's mode gives the form.
export const c2Values = {
  tipografia: 'Source Serif 4',
  color: '#B33F76',
  radio: '4px',
} as const

// The c2 cover's variables (portadas-assets.md §8), with the exact names and values of
// docs/figma-archivo-design-system.md §1. The three that receive the floating values:
// palette/primary/main, typography/h1/fontFamily and button/borderRadius (the button's own
// radius, not shape/buttonRadius, Augusto 1 nov).
export const coverVariables = [
  { name: 'palette/primary/main', type: 'Color', default: '#2B96D3', norte: '#008668', cardinal: '#B33F76' },
  { name: 'palette/primary/dark', type: 'Color', default: '#187DB8', norte: '#006D52', cardinal: '#95295F' },
  { name: 'palette/primary/light', type: 'Color', default: '#63B8EF', norte: '#23AA8A', cardinal: '#DA6399' },
  { name: 'palette/primary/contrastText', type: 'Color', default: '#FFFFFF', norte: '#FFFFFF', cardinal: '#FFFFFF' },
  { name: 'typography/h1/fontFamily', type: 'String', default: 'Poppins', norte: 'Manrope', cardinal: 'Source Serif 4' },
  { name: 'typography/body1/fontFamily', type: 'String', default: 'Poppins', norte: 'Manrope', cardinal: 'IBM Plex Sans' },
  { name: 'shape/borderRadius', type: 'Number', default: '8', norte: '12', cardinal: '4' },
  { name: 'button/borderRadius', type: 'Number', default: '8', norte: '999', cardinal: '4' },
] as const

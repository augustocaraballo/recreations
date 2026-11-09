// The flow of the case 1 pieces (docs/products/fleet.md §4), laid out in canvas units
// (the canvas zooms it out to fit). Node and component names are identifiers: the same
// in both languages. `x` is a node's left edge and `cy` the line its connectors sit on.
import type { ScreenName } from '@/bank/screens'
import type { BankId } from '@/data/app-banco'
import dataCardinal from '../../tokens/figma/data-banco-cardinal.tokens.json'

export type FlowNode =
  | { id: string; kind: 'start' | 'end'; x: number; cy: number }
  | { id: string; kind: 'screen'; screen: ScreenName; x: number; cy: number }
  | { id: string; kind: 'decision' | 'action'; name: string; x: number; cy: number }
  // A node just added, with nothing chosen yet: a screen's size, titled with its id.
  | { id: string; kind: 'empty'; name: string; x: number; cy: number }
  // A subflow is a box around its own nodes; `top` and `height` frame them. Its title is
  // the component it runs (`flow`, a name in t.fleet.flows); `template`: an instanced
  // template, whose title carries the template icon instead of the flow icon.
  | {
      id: string
      kind: 'subflow'
      flow: FlowKey
      template?: boolean
      x: number
      cy: number
      top: number
      width: number
      height: number
    }

// The flow components of the space (their names are in t.fleet.flows).
export type FlowKey = 'otp' | 'sii'

export type FlowEdge = {
  from: string
  to: string
  // Decision cables carry their condition, an identifier (fleet.md §3.3).
  condition?: string
}

export type Flow = { nodes: FlowNode[]; edges: FlowEdge[] }

// Rows: the main line at cy 147; the rejected branch and the OTP error below, at cy 357.
// End sits between them, so both cables into it are even S curves. The OTP's screens sit
// 24 inside its box, so its input and ScreenOtp's (14 px connectors) don't touch.
const main = 147
const low = 357
const between = (main + low) / 2

export const accountFlow: Flow = {
  nodes: [
    { id: 'otp', kind: 'subflow', flow: 'otp', template: true, x: 432, cy: main, top: 0, width: 576, height: 448 },
    { id: 'start', kind: 'start', x: 0, cy: main },
    { id: 'register', kind: 'screen', screen: 'ScreenRegister', x: 144, cy: main },
    { id: 'otpScreen', kind: 'screen', screen: 'ScreenOtp', x: 456, cy: main },
    { id: 'otpError', kind: 'screen', screen: 'ModalOtpError', x: 752, cy: low },
    { id: 'evaluation', kind: 'screen', screen: 'ScreenEvaluation', x: 1056, cy: main },
    { id: 'decision', kind: 'decision', name: 'EvaluationDecision', x: 1344, cy: main },
    { id: 'offer', kind: 'screen', screen: 'ScreenOffer', x: 1520, cy: main },
    { id: 'evaluationError', kind: 'screen', screen: 'ModalEvaluationError', x: 1520, cy: low },
    { id: 'documents', kind: 'screen', screen: 'ScreenDocuments', x: 1808, cy: main },
    { id: 'signature', kind: 'action', name: 'ElectronicSignature', x: 2112, cy: main },
    { id: 'confirmation', kind: 'screen', screen: 'ScreenConfirmation', x: 2224, cy: main },
    { id: 'end', kind: 'end', x: 2584, cy: between },
  ],
  edges: [
    { from: 'start', to: 'register' },
    { from: 'register', to: 'otp' },
    // Inside the subflow, the error path ends at the modal: no cable leaves it.
    { from: 'otpScreen', to: 'otpError' },
    { from: 'otp', to: 'evaluation' },
    { from: 'evaluation', to: 'decision' },
    { from: 'decision', to: 'offer', condition: 'approved' },
    { from: 'decision', to: 'evaluationError', condition: 'rejected' },
    { from: 'offer', to: 'documents' },
    { from: 'documents', to: 'signature' },
    { from: 'signature', to: 'confirmation' },
    { from: 'confirmation', to: 'end' },
    { from: 'evaluationError', to: 'end' },
  ],
}

// A node's warnings in the properties panel read like console output, so they are not
// translated: the same English in both languages (pieces/c1-otp-como-nodo.md).
export const nodeIssues = {
  noFlow: (id: string) => `Error: ${id} has no flow selected`,
  noInput: (id: string) => `Warning: ${id} has no incoming connection`,
  noOutput: (id: string) => `Warning: ${id} has no outgoing connection`,
}

// The environment selector in the footer (fleet.md §1.4): not translated; "dev" shows.
export const environments = ['dev', 'homo', 'prod']

// The Componentes list (pieces/c1-modal-instanciar.md). Dates are ISO and times "HH:mm",
// formatted per language; component names are identifiers, except the flows', which are
// keys in t.fleet.componentNames.
export type ComponentType = 'flow' | 'screen' | 'composite' | 'basic'
export type VersionStatus = 'published' | 'pending'

export type ComponentVersion = {
  number: string
  status: VersionStatus
  date: string
  time: string
}

export type FleetComponent = {
  id: string
  type: ComponentType
  // A translated name (a key in t.fleet.componentNames) or an identifier.
  name: { key: ComponentNameKey } | { id: string }
  // An instance of a template: the puzzle icon in place of the flow icon.
  template?: boolean
  thumbnail: { screen: ScreenName; bank: BankId }
  created: string
  updated: string
  // The newest, as many as fit beside the thumbnail (up to 3); `more`: older ones exist,
  // behind "Ver más".
  versions: ComponentVersion[]
  more?: boolean
}

export type ComponentNameKey = 'contact' | 'businessAccount'

// The space that instances the template, in Banco Cardinal. Space names are not translated.
export const cuentasSpace = 'Squad Cuentas'

// Squad Cuentas' components in Banco Cardinal, newest update first.
export const cuentasComponents: FleetComponent[] = [
  {
    id: 'contact',
    type: 'flow',
    name: { key: 'contact' },
    thumbnail: { screen: 'ScreenContactForm', bank: 'cardinal' },
    created: '2025-02-03',
    updated: '2025-03-12',
    versions: [
      { number: 'v1.4', status: 'published', date: '2025-03-12', time: '10:05' },
      { number: 'v1.3', status: 'published', date: '2025-02-28', time: '16:40' },
      { number: 'v1.2', status: 'published', date: '2025-02-14', time: '11:20' },
    ],
    // v1.1 and v1.0, behind "Ver más".
    more: true,
  },
  {
    id: 'contactForm',
    type: 'screen',
    name: { id: 'ScreenContactForm' },
    thumbnail: { screen: 'ScreenContactForm', bank: 'cardinal' },
    created: '2025-02-03',
    updated: '2025-03-12',
    versions: [
      { number: 'v1.2', status: 'published', date: '2025-03-12', time: '09:58' },
      { number: 'v1.1', status: 'published', date: '2025-02-21', time: '15:12' },
    ],
  },
  {
    id: 'contactSuccess',
    type: 'screen',
    name: { id: 'ScreenContactSuccess' },
    thumbnail: { screen: 'ScreenContactSuccess', bank: 'cardinal' },
    created: '2025-02-03',
    updated: '2025-03-11',
    versions: [{ number: 'v1.0', status: 'pending', date: '2025-03-11', time: '18:12' }],
  },
]

// The instance of "Cuenta corriente para empresas" once it lands: Norte's values and its own
// versioning, starting at v1.0 (pending, like every new version).
export const instancedAccount: FleetComponent = {
  id: 'businessAccount',
  type: 'flow',
  name: { key: 'businessAccount' },
  template: true,
  thumbnail: { screen: 'ScreenRegister', bank: 'norte' },
  created: '2025-03-24',
  updated: '2025-03-24',
  versions: [{ number: 'v1.0', status: 'pending', date: '2025-03-24', time: '11:42' }],
}

// Templates published by other spaces of Banco Norte (names in t.fleet.templates).
export type TemplateKey = 'businessAccount' | 'otp' | 'sii'
export const templates: { key: TemplateKey; bank: BankId; space: string }[] = [
  { key: 'businessAccount', bank: 'norte', space: 'Squad Onboarding' },
  { key: 'otp', bank: 'norte', space: 'Squad Identidad' },
  { key: 'sii', bank: 'norte', space: 'Squad Identidad' },
]

// The published versions of "Cuenta corriente para empresas", newest first. Each one's
// Markdown is in t.fleet.createModal.notes; v1.3 has none and shows v2.0's.
export type TemplateVersion = { number: 'v2.1' | 'v2.0' | 'v1.3'; date: string; time: string }
export const accountVersions: TemplateVersion[] = [
  { number: 'v2.1', date: '2025-03-20', time: '10:42' },
  { number: 'v2.0', date: '2025-03-11', time: '16:05' },
  { number: 'v1.3', date: '2025-02-27', time: '09:18' },
]

// The `styles` collection of the instance (pieces/c1-instanciar-y-cambiar-banco.md), from
// each bank's tokens (app-banco.md §1 and §7.1). MUI-style names, never translated. One
// value per bank mode; Default has none (not built). gray 9 is the DESIGN.md token.
export type StyleVariable =
  | { name: string; kind: 'color' | 'font'; values: Record<BankId, string> }
  | { name: string; kind: 'radius'; values: Record<BankId, number> }
export type StyleGroup = { path: string[]; variables: StyleVariable[] }

export const styleGroups: StyleGroup[] = [
  {
    path: ['palette', 'primary'],
    variables: [
      { name: 'main', kind: 'color', values: { norte: '#008668', cardinal: '#B33F76' } },
      { name: 'dark', kind: 'color', values: { norte: '#006D52', cardinal: '#95295F' } },
      { name: 'light', kind: 'color', values: { norte: '#23AA8A', cardinal: '#DA6399' } },
      { name: 'contrastText', kind: 'color', values: { norte: '#FFFFFF', cardinal: '#FFFFFF' } },
    ],
  },
  {
    path: ['palette', 'background'],
    variables: [{ name: 'default', kind: 'color', values: { norte: '#FFFFFF', cardinal: '#FFFFFF' } }],
  },
  {
    path: ['palette', 'text'],
    variables: [{ name: 'primary', kind: 'color', values: { norte: '#222432', cardinal: '#222432' } }],
  },
  {
    path: ['typography'],
    variables: [
      { name: 'h1/fontFamily', kind: 'font', values: { norte: 'Manrope', cardinal: 'Source Serif 4' } },
      { name: 'body1/fontFamily', kind: 'font', values: { norte: 'Manrope', cardinal: 'IBM Plex Sans' } },
    ],
  },
  {
    path: ['shape'],
    variables: [
      { name: 'borderRadius', kind: 'radius', values: { norte: 12, cardinal: 4 } },
      { name: 'buttonRadius', kind: 'radius', values: { norte: 999, cardinal: 4 } },
    ],
  },
]

// The node tree of ScreenRegister's editor (pieces/c1-arbol-espejo-de-layers.md): the
// layers of its Figma file, non-component nodes included, with ids in tree order. Names,
// ids, props and function names are identifiers: the same in both languages.
export type TreeNodeType = Exclude<ComponentType, 'flow'> | 'node'

// A function on a node: its name and what it does (a key in t.fleet.editor.functions) or
// the event that runs it ("onClick", not translated).
export type NodeFunction = { name: string; detail: { key: FunctionDetailKey } | { event: string } }
export type FunctionDetailKey = 'storesFields' | 'looksUpBusiness' | 'onMount'

export type TreeNode = {
  id: string
  name: string
  type: TreeNodeType
  children?: TreeNode[]
  // Children drawn collapsed: the chevron shows and does nothing (a Basic's input).
  collapsed?: boolean
  // From Figma, read only. Every component has `device` (desktop); a non-component, none.
  props?: [key: string, value: string][]
  hooks?: NodeFunction[]
  lifecycle?: NodeFunction[]
  triggers?: NodeFunction[]
}

const device: [string, string] = ['device', 'desktop']
const basic = (id: string, name: string): TreeNode => ({ id, name, type: 'basic', collapsed: true, props: [device] })

export const registerTree: TreeNode = {
  id: 'node_01',
  name: 'ScreenRegister',
  type: 'screen',
  props: [device],
  hooks: [
    { name: 'useRegisterForm', detail: { key: 'storesFields' } },
    { name: 'useBusinessLookup', detail: { key: 'looksUpBusiness' } },
  ],
  lifecycle: [{ name: 'trackScreenView', detail: { key: 'onMount' } }],
  children: [
    {
      id: 'node_02',
      name: 'Main',
      type: 'node',
      children: [
        basic('node_03', 'Stepper'),
        {
          id: 'node_04',
          name: 'Content',
          type: 'node',
          children: [
            {
              id: 'node_05',
              name: 'Header',
              type: 'node',
              children: [
                { id: 'node_06', name: 'Title', type: 'node' },
                { id: 'node_07', name: 'Description', type: 'node' },
              ],
            },
            {
              id: 'node_08',
              name: 'FormRegister',
              type: 'composite',
              props: [device],
              children: [
                basic('node_09', 'BusinessRut'),
                basic('node_10', 'ApplicantName'),
                basic('node_11', 'ApplicantRut'),
                basic('node_12', 'Phone'),
                basic('node_13', 'Email'),
                basic('node_14', 'Consent'),
                {
                  id: 'node_15',
                  name: 'ButtonContinue',
                  type: 'basic',
                  collapsed: true,
                  props: [device, ['label', '"Continuar"'], ['hierarchy', 'primary'], ['showIcon', 'false']],
                  triggers: [
                    { name: 'submitRegister', detail: { event: 'onClick' } },
                    { name: 'trackContinueClick', detail: { event: 'onClick' } },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    { id: 'node_16', name: 'SidebarBrand', type: 'composite', collapsed: true, props: [device] },
  ],
}

// The `data` collection in Banco Cardinal mode (pieces/c1-espejo-de-variables.md), read
// straight from the Figma JSON so it stays the only source. Names and values are data:
// never translated.
type DataNode = { $value?: unknown } & { [key: string]: unknown }
export type DataGroup = { path: string[]; variables: { name: string; value: string }[] }
export const dataCollection = 'data'
const dataRoot = dataCardinal as unknown as DataNode

const isToken = (node: unknown): node is DataNode => typeof node === 'object' && node !== null && '$value' in node

// Every group under `path` that holds variables, in the JSON's order, like the rows of
// Figma's table: BusinessChecking / ScreenRegister / Stepper, then Header…
export function dataGroups(path: string[]): DataGroup[] {
  let node = dataRoot
  for (const key of path) node = node[key] as DataNode
  const groups: DataGroup[] = []
  const walk = (group: DataNode, at: string[]) => {
    const variables = Object.entries(group)
      .filter(([, child]) => isToken(child))
      .map(([name, child]) => ({ name, value: String((child as DataNode).$value) }))
    if (variables.length) groups.push({ path: at, variables })
    for (const [name, child] of Object.entries(group)) if (!isToken(child)) walk(child as DataNode, [...at, name])
  }
  walk(node, path)
  return groups
}

// The subgroups of a group (the keys that are not variables), in the JSON's order, for
// the groups list: BusinessChecking › ScreenRegister, ScreenOtp…
export function dataSubgroups(path: string[]): string[] {
  let node = dataRoot
  for (const key of path) node = node[key] as DataNode
  return Object.entries(node)
    .filter(([, child]) => !isToken(child))
    .map(([name]) => name)
}

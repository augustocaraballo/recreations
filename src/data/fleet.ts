// The flow of the case 1 pieces (docs/products/fleet.md §4), laid out in canvas units
// (the canvas zooms it out to fit). Node and component names are identifiers: the same
// in both languages. `x` is a node's left edge and `cy` the line its connectors sit on.
import type { ScreenName } from '@/bank/screens'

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

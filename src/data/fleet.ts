// The flow of the case 1 pieces (docs/products/fleet.md §4), laid out in canvas units
// (the canvas zooms it out to fit). Node and component names are identifiers: the same
// in both languages. `x` is a node's left edge and `cy` the line its connectors sit on.
import type { ScreenName } from '@/bank/screens'

export type FlowNode =
  | { id: string; kind: 'start' | 'end'; x: number; cy: number }
  | { id: string; kind: 'screen'; screen: ScreenName; x: number; cy: number }
  | { id: string; kind: 'decision' | 'action'; name: string; x: number; cy: number }
  // A subflow is a box around its own nodes; `top` and `height` frame them.
  | { id: string; kind: 'subflow'; name: string; x: number; cy: number; top: number; width: number; height: number }

export type FlowEdge = {
  from: string
  to: string
  // Decision cables carry their condition, an identifier (fleet.md §3.3).
  condition?: string
}

export type Flow = { nodes: FlowNode[]; edges: FlowEdge[] }

// Rows: the main line at cy 147; the rejected branch and the OTP error below, at cy 357.
// End sits between them, so both cables into it are even S curves.
const main = 147
const low = 357
const between = (main + low) / 2

export const accountFlow: Flow = {
  nodes: [
    { id: 'otp', kind: 'subflow', name: 'OTP', x: 432, cy: main, top: 0, width: 560, height: 448 },
    { id: 'start', kind: 'start', x: 0, cy: main },
    { id: 'register', kind: 'screen', screen: 'ScreenRegister', x: 144, cy: main },
    { id: 'otpScreen', kind: 'screen', screen: 'ScreenOtp', x: 448, cy: main },
    { id: 'otpError', kind: 'screen', screen: 'ModalOtpError', x: 736, cy: low },
    { id: 'evaluation', kind: 'screen', screen: 'ScreenEvaluation', x: 1040, cy: main },
    { id: 'decision', kind: 'decision', name: 'EvaluationDecision', x: 1328, cy: main },
    { id: 'offer', kind: 'screen', screen: 'ScreenOffer', x: 1504, cy: main },
    { id: 'evaluationError', kind: 'screen', screen: 'ModalEvaluationError', x: 1504, cy: low },
    { id: 'documents', kind: 'screen', screen: 'ScreenDocuments', x: 1792, cy: main },
    { id: 'signature', kind: 'action', name: 'ElectronicSignature', x: 2096, cy: main },
    { id: 'confirmation', kind: 'screen', screen: 'ScreenConfirmation', x: 2208, cy: main },
    { id: 'end', kind: 'end', x: 2568, cy: between },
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

// The environment selector in the footer (fleet.md §1.4): not translated; "dev" shows.
export const environments = ['dev', 'homo', 'prod']

// Base A2 (docs/products/backoffice.md §6). Keys in camelCase and catalog values in
// snake_case, the same in both languages; display names live in src/i18n/.
import type { BadgeColor, BadgeEmphasis } from '@/system/Badge'

export const stageKeys = ['registro', 'otp', 'evaluacion', 'oferta', 'firma'] as const
export const stateKeys = ['activa', 'en_espera', 'rechazada', 'finalizada'] as const
export const productKeys = ['tarjeta_credito', 'credito_hipotecario', 'leasing', 'capital_trabajo'] as const

export type StageKey = (typeof stageKeys)[number]
export type StateKey = (typeof stateKeys)[number]
export type ProductKey = (typeof productKeys)[number]

export const stageStyles: Record<StageKey, { color: BadgeColor; emphasis: BadgeEmphasis }> = {
  registro: { color: 'gray', emphasis: 'subtle' },
  otp: { color: 'gray', emphasis: 'text' },
  evaluacion: { color: 'yellow', emphasis: 'subtle' },
  oferta: { color: 'sky', emphasis: 'subtle' },
  firma: { color: 'green', emphasis: 'subtle' },
}

// [RECREACIÓN] Status styles (backoffice.md §6), wherever a status shows as a badge.
export const stateStyles: Record<StateKey, { color: BadgeColor; emphasis: BadgeEmphasis }> = {
  activa: { color: 'sky', emphasis: 'subtle' },
  en_espera: { color: 'yellow', emphasis: 'subtle' },
  rechazada: { color: 'red', emphasis: 'subtle' },
  finalizada: { color: 'green', emphasis: 'subtle' },
}

// Substages and the stage they hang from.
export const stageParents: Partial<Record<StageKey, StageKey>> = { otp: 'registro' }

export type Request = {
  requestId: string
  applicantName: string
  applicantDocument: string
  product: ProductKey[]
  createdAt: string
  // [RECREACIÓN] Only the request shown in the detail has it (backoffice.md §6).
  updatedAt?: string
  stage: StageKey
  state: StateKey
}

// Most recent first.
export const requests: Request[] = [
  {
    requestId: 'd4e7-1b5a',
    applicantName: 'Tostadora Grano Alto',
    applicantDocument: '76.601.228-0',
    product: ['tarjeta_credito'],
    createdAt: '2025-03-14T16:20:11',
    stage: 'registro',
    state: 'activa',
  },
  {
    requestId: 'b95d-2a47',
    applicantName: 'Ferretería El Tornillo Feliz',
    applicantDocument: '76.519.884-4',
    product: ['capital_trabajo'],
    createdAt: '2025-03-13T10:05:48',
    stage: 'otp',
    state: 'en_espera',
  },
  {
    requestId: 'a41f-90c2',
    applicantName: 'Panadería Los Almendros',
    applicantDocument: '76.482.193-9',
    product: ['capital_trabajo'],
    createdAt: '2025-03-12T09:41:07',
    updatedAt: '2025-03-14T11:26:52',
    stage: 'evaluacion',
    state: 'activa',
  },
  {
    requestId: '5a0e-d73f',
    applicantName: 'Taller Mecánico Piñón',
    applicantDocument: '77.124.468-8',
    product: ['credito_hipotecario', 'leasing'],
    createdAt: '2025-03-11T12:47:30',
    stage: 'evaluacion',
    state: 'en_espera',
  },
  {
    requestId: '7c03-e1b8',
    applicantName: 'Transportes Cóndor Azul',
    applicantDocument: '76.377.602-6',
    product: ['leasing', 'tarjeta_credito', 'capital_trabajo'],
    createdAt: '2025-03-10T08:15:59',
    stage: 'oferta',
    state: 'activa',
  },
  {
    requestId: '3fa6-c904',
    applicantName: 'Imprenta Tinta Viva',
    applicantDocument: '76.458.771-5',
    product: ['tarjeta_credito'],
    createdAt: '2025-03-07T15:32:04',
    stage: 'evaluacion',
    state: 'rechazada',
  },
  {
    requestId: '91bc-48e2',
    applicantName: 'Vivero Hoja Verde',
    applicantDocument: '77.335.904-0',
    product: ['leasing', 'capital_trabajo'],
    createdAt: '2025-03-06T11:09:42',
    stage: 'firma',
    state: 'activa',
  },
  {
    requestId: 'e218-6fd0',
    applicantName: 'Lavandería Burbuja Clara',
    applicantDocument: '76.266.315-5',
    product: ['credito_hipotecario'],
    createdAt: '2025-03-04T09:58:23',
    stage: 'firma',
    state: 'finalizada',
  },
]

// The List view columns, in their default order, and the data keys each one shows
// (backoffice.md §3: the left panel lists keys, not display names).
export const listColumnIds = ['requestId', 'applicant', 'product', 'stage', 'state'] as const
export type ListColumnId = (typeof listColumnIds)[number]

export const listColumnKeys: Record<ListColumnId, (keyof Request)[]> = {
  requestId: ['requestId'],
  applicant: ['applicantName', 'applicantDocument'],
  product: ['product'],
  stage: ['stage'],
  state: ['state'],
}

// The Solicitante column as the PM configured it (backoffice.md §3).
export type FieldColor = 'dark_gray' | 'gray' | 'blue'
export type FieldSize = 14 | 12

export type ColumnField = {
  key: keyof Request
  color: FieldColor
  size: FieldSize
}

export type ColumnConfig = {
  fields: ColumnField[]
  sortable: boolean
  pinned: boolean
}

export const applicantColumn: ColumnConfig = {
  fields: [
    { key: 'applicantName', color: 'dark_gray', size: 14 },
    { key: 'applicantDocument', color: 'gray', size: 14 },
  ],
  sortable: true,
  pinned: false,
}

// Detail tabs (backoffice.md §5). A Custom tab has its own layout; an API tab shows
// the data of one of the available APIs.
export type TabType = 'custom' | 'api'
export type TabApi = 'riesgo' | 'firma'
export const tabApis: TabApi[] = ['riesgo', 'firma']

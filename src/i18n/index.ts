import { en } from './en'
import { es } from './es'

// Same keys as es.ts, any string values: a missing key in en.ts fails `npm run check`.
type Widen<T> = {
  [K in keyof T]: T[K] extends string ? string : T[K] extends string[] ? string[] : Widen<T[K]>
}
// A bank's own copy: only the strings that differ from the shared `bank`, at any depth.
export type Overrides<T> = {
  [K in keyof T]?: T[K] extends string | string[] ? T[K] : Overrides<T[K]>
}
export type Dict = Omit<Widen<typeof es>, 'bankCardinal' | 'bankDefault'> & {
  bankCardinal: Overrides<Widen<typeof es>['bank']>
  bankDefault: Overrides<Widen<typeof es>['bank']>
}
export type Lang = 'es' | 'en'

export const lang: Lang = new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'es'
export const t: Dict = lang === 'en' ? en : es

// ISO date to "12 mar 2025" (es) or "Mar 12, 2025" (en), backoffice.md §6.
// A date alone ("2025-03-12") reads as local midnight; JS would take it as UTC and show the
// day before west of Greenwich.
export function formatDate(iso: string) {
  return new Intl.DateTimeFormat(lang === 'en' ? 'en-US' : 'es', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(iso.length === 10 ? `${iso}T00:00` : iso))
}

// ISO date and "HH:mm" to "12 mar 2025, 10:05" (es) or "Mar 12, 2025, 10:05" (en).
export function formatDateTime(iso: string, time: string) {
  return `${formatDate(iso)}, ${time}`
}

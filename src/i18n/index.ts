import { en } from './en'
import { es } from './es'

// Same keys as es.ts, any string values: a missing key in en.ts fails `npm run check`.
type Widen<T> = {
  [K in keyof T]: T[K] extends string ? string : T[K] extends string[] ? string[] : Widen<T[K]>
}
export type Dict = Widen<typeof es>
export type Lang = 'es' | 'en'

export const lang: Lang = new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'es'
export const t: Dict = lang === 'en' ? en : es

// ISO date to "12 mar 2025" (es) or "Mar 12, 2025" (en), backoffice.md §6.
export function formatDate(iso: string) {
  return new Intl.DateTimeFormat(lang === 'en' ? 'en-US' : 'es', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(iso))
}

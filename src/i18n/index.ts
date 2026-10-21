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

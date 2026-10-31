import { createContext, useContext, useMemo, type ReactNode } from 'react'
import { banks, type BankId } from '@/data/app-banco'
import { t, type Dict, type Overrides } from '@/i18n'

export type { BankId }

// A bank, or the Default mode: Fleet's own brand with no bank (app-banco.md §8). Default
// is not in `banks`: no Fleet select or style table lists it as a bank.
export type Brand = BankId | 'default'

const BankContext = createContext<Brand | null>(null)

type BankScopeProps = {
  bank: Brand
  children: ReactNode
}

// The one place that picks a bank: its tokens (src/bank/bank.css), type and copy apply to
// everything inside. Changing banks is changing `bank`; no screen takes a color or text prop.
export function BankScope({ bank, children }: BankScopeProps) {
  return (
    <BankContext value={bank}>
      <div data-bank={bank} className="contents font-bank-text text-gray-9">
        {children}
      </div>
    </BankContext>
  )
}

type BankText = Dict['bank']

// Each bank's copy over the shared one, in the current language (app-banco.md §7.2).
const overrides: Record<Brand, Overrides<BankText>> = {
  norte: {},
  cardinal: t.bankCardinal,
  default: t.bankDefault,
}

// Default names no bank: its copy has no `{bank}` to fill.
const brandName = (bank: Brand) => (bank === 'default' ? '' : banks[bank].name)

// Objects merge key by key; strings and arrays are replaced whole. `{bank}` becomes the
// bank's name ("Autorizo a Banco Cardinal…").
function merge(base: unknown, over: unknown, name: string): unknown {
  if (typeof base === 'string') return ((over as string | undefined) ?? base).replace('{bank}', name)
  if (Array.isArray(base)) return ((over as string[] | undefined) ?? base).map((s) => s.replace('{bank}', name))
  const own = (over ?? {}) as Record<string, unknown>
  return Object.fromEntries(
    Object.entries(base as Record<string, unknown>).map(([key, value]) => [key, merge(value, own[key], name)]),
  )
}

// The app's copy for the bank of the nearest BankScope.
export function useBankText(): BankText {
  const bank = useContext(BankContext)
  if (!bank) throw new Error('useBankText needs a BankScope above it')
  return useMemo(() => merge(t.bank, overrides[bank], brandName(bank)) as BankText, [bank])
}

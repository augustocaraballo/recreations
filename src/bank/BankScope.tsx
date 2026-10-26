import { createContext, useContext, useMemo, type ReactNode } from 'react'
import { banks, type BankId } from '@/data/app-banco'
import { t, type Dict, type Overrides } from '@/i18n'

export type { BankId }

const BankContext = createContext<BankId | null>(null)

type BankScopeProps = {
  bank: BankId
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
const overrides: Record<BankId, Overrides<BankText>> = {
  norte: {},
  cardinal: t.bankCardinal,
}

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
  return useMemo(() => merge(t.bank, overrides[bank], banks[bank].name) as BankText, [bank])
}

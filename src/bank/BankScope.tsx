import type { ReactNode } from 'react'

export type BankId = 'norte'

type BankScopeProps = {
  bank: BankId
  children: ReactNode
}

// The one place that picks a bank: its tokens (src/bank/bank.css) and type apply to
// everything inside. Changing banks is changing `bank`; no screen takes a color prop.
export function BankScope({ bank, children }: BankScopeProps) {
  return (
    <div data-bank={bank} className="contents font-bank-text text-gray-9">
      {children}
    </div>
  )
}

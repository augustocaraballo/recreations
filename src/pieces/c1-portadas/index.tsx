import { BankScope } from '@/bank/BankScope'
import { CoverContext } from '@/bank/layout/ScreenLayout'
import { screens } from '@/bank/screens'
import { covers } from './covers'

export const frame = { variant: 'plain' } as const

function fromQuery() {
  const query = new URLSearchParams(location.search)
  return (
    covers.find((c) => c.screen === query.get('screen') && c.bank === query.get('bank')) ?? covers[0]
  )
}

// One bank screen in the cover view (not a published piece): 800 × 800, no brand panel,
// Continue enabled. `?screen=ScreenOtp&bank=cardinal` picks it; without them, the first.
export default function Portadas() {
  const { screen, bank } = fromQuery()
  const Screen = screens[screen]
  return (
    <CoverContext value>
      <BankScope bank={bank}>
        <Screen />
      </BankScope>
    </CoverContext>
  )
}

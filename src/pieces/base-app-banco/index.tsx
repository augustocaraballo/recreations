import { useState } from 'react'
import { BankScope } from '@/bank/BankScope'
import { Scaled } from '@/bank/Scaled'
import {
  ModalEvaluationError,
  ModalOtpError,
  ScreenConfirmation,
  ScreenContactForm,
  ScreenContactSuccess,
  ScreenDocuments,
  ScreenEvaluation,
  ScreenOffer,
  ScreenOtp,
  ScreenRegister,
} from '@/bank/screens'
import { banks, type BankId } from '@/data/app-banco'
import { SegmentedControl } from '@/system/SegmentedControl'

export const frame = { variant: 'bare' } as const

// Component names, not copy: the same in both languages (app-banco.md §4).
const screens = [
  { name: 'ScreenRegister', Screen: ScreenRegister },
  { name: 'ScreenOtp', Screen: ScreenOtp },
  { name: 'ModalOtpError', Screen: ModalOtpError },
  { name: 'ScreenEvaluation', Screen: ScreenEvaluation },
  { name: 'ModalEvaluationError', Screen: ModalEvaluationError },
  { name: 'ScreenOffer', Screen: ScreenOffer },
  { name: 'ScreenDocuments', Screen: ScreenDocuments },
  { name: 'ScreenConfirmation', Screen: ScreenConfirmation },
]

// Cardinal's contact app (app-banco.md §7.3): only Cardinal publishes it.
const contactScreens = [
  { name: 'ScreenContactForm', Screen: ScreenContactForm },
  { name: 'ScreenContactSuccess', Screen: ScreenContactSuccess },
]

const bankOptions = Object.entries(banks).map(([key, { name }]) => ({ key, label: name }))

function initialBank(): BankId {
  return new URLSearchParams(location.search).get('bank') === 'cardinal' ? 'cardinal' : 'norte'
}

// Review page for base A4 (not a piece, never exported): the screens at 1x, then at
// thumbnail size to check they still read as distinct screens from afar. The selector
// (or ?bank=cardinal) only changes the BankScope's bank.
export default function BaseAppBanco() {
  const [bank, setBank] = useState(initialBank)
  const shown = bank === 'cardinal' ? [...screens, ...contactScreens] : screens

  return (
    <div className="flex flex-col gap-12">
      <div className="self-start">
        <SegmentedControl options={bankOptions} activeKey={bank} onChange={(key) => setBank(key as BankId)} />
      </div>
      <BankScope bank={bank}>
        {shown.map(({ name, Screen }) => (
          <section key={name} className="flex flex-col gap-3">
            <h2 className="font-sans text-heading-md text-gray-9">{name}</h2>
            <Scaled>
              <Screen />
            </Scaled>
          </section>
        ))}
        <div className="grid grid-cols-[repeat(4,200px)] gap-6">
          {shown.map(({ name, Screen }) => (
            <Scaled key={name} width={200}>
              <Screen />
            </Scaled>
          ))}
        </div>
      </BankScope>
    </div>
  )
}

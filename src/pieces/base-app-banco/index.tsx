import { BankScope } from '@/bank/BankScope'
import { Scaled } from '@/bank/Scaled'
import {
  ModalEvaluationError,
  ModalOtpError,
  ScreenConfirmation,
  ScreenDocuments,
  ScreenEvaluation,
  ScreenOffer,
  ScreenOtp,
  ScreenRegister,
} from '@/bank/screens'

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

// Review page for base A4 (not a piece, never exported): the 8 screens at 1x, then at
// thumbnail size to check they still read as distinct screens from afar.
export default function BaseAppBanco() {
  return (
    <BankScope bank="norte">
      <div className="flex flex-col gap-12">
        {screens.map(({ name, Screen }) => (
          <section key={name} className="flex flex-col gap-3">
            <h2 className="font-sans text-heading-md text-gray-9">{name}</h2>
            <Scaled>
              <Screen />
            </Scaled>
          </section>
        ))}
        <div className="grid grid-cols-[repeat(4,200px)] gap-6">
          {screens.map(({ name, Screen }) => (
            <Scaled key={name} width={200}>
              <Screen />
            </Scaled>
          ))}
        </div>
      </div>
    </BankScope>
  )
}

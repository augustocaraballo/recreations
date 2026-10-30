import {
  CaretDownIcon,
  CheckCircleIcon,
  CreditCardIcon,
  DeviceMobileIcon,
  DeviceTabletIcon,
  EyeIcon,
  LockKeyIcon,
  MinusIcon,
  PlusIcon,
  WarningCircleIcon,
  XIcon,
  type Icon,
} from '@phosphor-icons/react'
import {
  business,
  maskedPhone,
  otpLength,
  phonePrefix,
  terminalQuantities,
  type TerminalKey,
} from '@/data/app-banco'
import { useBankText } from '@/bank/BankScope'
import { ScreenLayout, ScreenTitle } from '@/bank/layout/ScreenLayout'
import { Button } from '@/bank/ui/Button'
import { Card, Checkbox, Input, OtpDigit } from '@/bank/ui/fields'
import { cn } from '@/system/lib/utils'

// The 8 screens of the bank app (app-banco.md §4), Cardinal's 2 contact screens (§7.3)
// and the offer step of Cardinal's card terminals app, in their initial state. Each one is
// 1280 × 800 and expects a BankScope above it; Scaled shows it at any size.

export function ScreenRegister() {
  const text = useBankText()
  const s = text.register
  return (
    <ScreenLayout step={1}>
      <ScreenTitle title={s.title} description={s.description} />
      <div className="mt-8 flex flex-col gap-4">
        <Input label={s.businessRut} node="BusinessRut" />
        <Input label={s.applicantName} node="ApplicantName" />
        <Input label={s.applicantRut} node="ApplicantRut" />
        <Input label={s.phone} prefix={phonePrefix} node="Phone" />
        <Input label={s.email} node="Email" />
      </div>
      <div className="mt-6">
        <Checkbox text={s.consent} node="Consent" />
      </div>
      <Button disabled className="mt-8 self-start" node="ButtonContinue">
        {text.continue}
      </Button>
    </ScreenLayout>
  )
}

export function ScreenOtp() {
  const text = useBankText()
  const s = text.otp
  return (
    <ScreenLayout step={1} centered>
      <span className="flex size-20 items-center justify-center rounded-full bg-subtle-bg text-subtle-text">
        <DeviceMobileIcon size={40} />
      </span>
      <div className="mt-6">
        <ScreenTitle title={s.title} description={s.description.replace('{phone}', maskedPhone)} />
      </div>
      <div className="mt-8 flex gap-3">
        {Array.from({ length: otpLength }, (_, i) => (
          <OtpDigit key={i} />
        ))}
      </div>
      <p className="mt-6 text-bank-small text-gray-7">
        {s.notReceived} <span className="text-gray-6">{s.resendIn}</span>
      </p>
      <div className="mt-8 flex gap-3">
        <Button variant="secondary">{s.changeNumber}</Button>
        <Button disabled>{text.continue}</Button>
      </div>
    </ScreenLayout>
  )
}

type BankModalProps = {
  icon: Icon
  title: string
  description: string
}

// One modal, two contents. Its veil covers the whole 1280 × 800 with no screen behind:
// that is how the error shows as a canvas node (app-banco.md §4). The icon is a warning
// (orange), not an error: neither outcome is the user's mistake nor final.
function BankModal({ icon: ModalIcon, title, description }: BankModalProps) {
  const { modal } = useBankText()
  return (
    <div className="relative flex h-[800px] w-[1280px] items-center justify-center bg-white">
      <div className="absolute inset-0 bg-gray-9/40" />
      <div
        role="dialog"
        aria-label={title}
        className="relative flex w-[440px] flex-col items-center rounded-card bg-white px-8 pt-12 pb-8 text-center shadow-lg"
      >
        <button
          type="button"
          aria-label={modal.close}
          className="absolute top-3 right-3 flex size-8 items-center justify-center rounded-full text-gray-7"
        >
          <XIcon size={20} />
        </button>
        <span className="flex size-16 items-center justify-center rounded-full bg-orange-1 text-orange-6">
          <ModalIcon size={32} />
        </span>
        <h2 className="mt-5 font-bank-title text-bank-subtitle">{title}</h2>
        <p className="mt-2 text-bank-body text-gray-7">{description}</p>
        <div className="mt-8 flex w-full gap-3">
          <Button variant="secondary" className="min-w-0 flex-1">
            {modal.close}
          </Button>
          <Button className="min-w-0 flex-1">{modal.gotIt}</Button>
        </div>
      </div>
    </div>
  )
}

export function ModalOtpError() {
  return <BankModal icon={LockKeyIcon} {...useBankText().modal.otpError} />
}

export function ModalEvaluationError() {
  return <BankModal icon={WarningCircleIcon} {...useBankText().modal.evaluationError} />
}

export function ScreenEvaluation() {
  const text = useBankText()
  const s = text.evaluation
  return (
    <ScreenLayout step={2}>
      <ScreenTitle title={s.title} description={s.description} />
      <Card className="mt-8 flex items-center gap-3">
        <CheckCircleIcon size={28} weight="fill" className="shrink-0 text-green-6" />
        <div className="flex flex-col gap-1">
          <p className="text-bank-label">{s.verified}</p>
          <p className="text-bank-body text-gray-7">
            {business.name} · {business.rut}
          </p>
        </div>
      </Card>
      <div className="mt-6">
        <Input
          label={s.password}
          type="password"
          trailing={
            <button
              type="button"
              aria-label={s.showPassword}
              className="-mr-2 flex size-8 shrink-0 items-center justify-center text-gray-7"
            >
              <EyeIcon size={20} />
            </button>
          }
        />
      </div>
      <div className="mt-6 flex flex-col gap-2">
        <Checkbox text={s.authorize} />
        <Checkbox text={s.terms} />
      </div>
      <Button disabled className="mt-8 self-start">
        {text.continue}
      </Button>
    </ScreenLayout>
  )
}

export function ScreenOffer() {
  const text = useBankText()
  const s = text.offer
  return (
    <ScreenLayout step={3}>
      <ScreenTitle title={s.title} description={s.description} />
      <Card className="mt-8 flex items-center gap-4 p-6">
        <CheckCircleIcon size={40} weight="fill" className="shrink-0 text-green-6" />
        <div className="flex flex-col gap-1">
          <p className="font-bank-title text-bank-subtitle">{text.panel.product}</p>
          <p className="text-bank-small text-gray-7">{s.includes}</p>
        </div>
      </Card>
      <Button className="mt-8 self-start">{text.continue}</Button>
    </ScreenLayout>
  )
}

const terminalIcons: Record<TerminalKey, Icon> = {
  mobile: DeviceMobileIcon,
  wireless: CreditCardIcon,
  smartPos: DeviceTabletIcon,
}

// − n +: two bordered 32 × 32 buttons with the quantity between them. Drawn only.
function Counter({ value }: { value: number }) {
  const s = useBankText().terminals
  return (
    <div className="flex shrink-0 items-center">
      <button
        type="button"
        aria-label={s.decrease}
        className="flex size-8 items-center justify-center rounded-control border border-gray-4 bg-white text-gray-9"
      >
        <MinusIcon size={16} />
      </button>
      <span className="w-8 text-center text-bank-label tabular-nums">{value}</span>
      <button
        type="button"
        aria-label={s.increase}
        className="flex size-8 items-center justify-center rounded-control border border-gray-4 bg-white text-gray-9"
      >
        <PlusIcon size={16} />
      </button>
    </div>
  )
}

// Banco Cardinal's card terminals app, step 3 (pieces/c1-dos-versiones-plantilla.md):
// the offer is choosing how many of each terminal to rent. A picked terminal's card has
// its border in accent.
export function ScreenTerminals() {
  const text = useBankText()
  const s = text.terminals
  return (
    <ScreenLayout step={3}>
      <ScreenTitle title={s.title} description={s.description} />
      <div className="mt-8 flex flex-col gap-3">
        {(Object.keys(terminalQuantities) as TerminalKey[]).map((key) => {
          const TerminalIcon = terminalIcons[key]
          const quantity = terminalQuantities[key]
          const item = s.items[key]
          return (
            <Card key={key} className={cn('flex items-center gap-3', quantity > 0 && 'border-accent')}>
              <TerminalIcon size={28} className="shrink-0 text-gray-7" />
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <p className="text-bank-label">{item.name}</p>
                <p className="text-bank-small text-gray-7">{item.description}</p>
              </div>
              <p className="shrink-0 text-bank-small whitespace-nowrap">{item.rent}</p>
              <Counter value={quantity} />
            </Card>
          )
        })}
      </div>
      <div className="mt-6 flex items-baseline justify-between">
        <p className="text-bank-label">{s.total}</p>
        <p className="font-bank-title text-bank-subtitle">{s.totalValue}</p>
      </div>
      <p className="mt-1 text-bank-small text-gray-7">{s.fee}</p>
      <Button className="mt-8 self-start">{text.continue}</Button>
    </ScreenLayout>
  )
}

export function ScreenDocuments() {
  const s = useBankText().documents
  return (
    <ScreenLayout step={4}>
      <ScreenTitle title={s.title} description={s.description} />
      <div className="mt-8 flex flex-col gap-3">
        {s.items.map((name) => (
          <Card key={name} className="flex items-center gap-3">
            <CheckCircleIcon size={24} className="shrink-0 text-gray-4" />
            <p className="flex-1 text-bank-label">{name}</p>
            <CaretDownIcon size={20} className="shrink-0 text-gray-7" />
          </Card>
        ))}
      </div>
      <Button disabled className="mt-8 self-start">
        {s.goToSigning}
      </Button>
    </ScreenLayout>
  )
}

export function ScreenConfirmation() {
  const s = useBankText().confirmation
  return (
    <ScreenLayout centered>
      <CheckCircleIcon size={96} weight="fill" className="text-green-6" />
      <div className="mt-6">
        <ScreenTitle title={s.title} description={s.description} />
      </div>
      <Button className="mt-8">{s.goToAccount}</Button>
    </ScreenLayout>
  )
}

// Banco Cardinal's contact app (app-banco.md §7.3): one step, so no stepper, and its own
// panel text. It reuses the register's field labels and consent.
export function ScreenContactForm() {
  const text = useBankText()
  const s = text.contact.form
  return (
    <ScreenLayout panel="contact">
      <ScreenTitle title={s.title} description={s.description} />
      <div className="mt-8 flex flex-col gap-4">
        <Input label={text.register.businessRut} />
        <Input label={s.name} />
        <Input label={text.register.phone} prefix={phonePrefix} />
        <Input label={text.register.email} />
      </div>
      <div className="mt-6">
        <Checkbox text={text.register.consent} />
      </div>
      <Button disabled className="mt-8 self-start">
        {s.send}
      </Button>
    </ScreenLayout>
  )
}

export function ScreenContactSuccess() {
  const s = useBankText().contact.success
  return (
    <ScreenLayout panel="contact" centered>
      <CheckCircleIcon size={96} weight="fill" className="text-green-6" />
      <div className="mt-6">
        <ScreenTitle title={s.title} description={s.description} />
      </div>
      <Button className="mt-8">{s.backToHome}</Button>
    </ScreenLayout>
  )
}

// The screens by component name, for whoever places them by name (the Fleet canvas).
export const screens = {
  ScreenRegister,
  ScreenOtp,
  ModalOtpError,
  ScreenEvaluation,
  ModalEvaluationError,
  ScreenOffer,
  ScreenDocuments,
  ScreenConfirmation,
  ScreenContactForm,
  ScreenContactSuccess,
  ScreenTerminals,
}

export type ScreenName = keyof typeof screens

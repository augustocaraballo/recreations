import type { ReactNode } from 'react'
import { CheckCircleIcon, DeviceMobileIcon, EyeIcon } from '@phosphor-icons/react'
import { portadasEs } from '@/i18n/portadas-es'
import { text } from './text'
import type { Device, FigmaScreen } from './routes'
import './tokens.css'
import './screens.css'

// The three bank screens rebuilt for the Figma plugin (docs/figma-archivo-design-system.md
// §8). Rules from the plugin test:
// - every element carries its layer name as aria-label (id, title and data-* are ignored);
// - every brand value is a var(--…) from tokens.css, in screens.css, never a literal;
// - only flex, one element per node, no unnamed wrappers;
// - the same tree on every device: only the layout values in screens.css change.

const cx = (...names: (string | false | undefined)[]) => names.filter(Boolean).join(' ')

function Screen({ name, device, step, centered, children }: { name: FigmaScreen; device: Device; step: 1 | 2; centered?: boolean; children: ReactNode }) {
  return (
    <div aria-label={name} data-device={device} className="fd-screen">
      <div aria-label="Main" className="fd-main">
        <Stepper screen={name} step={step} />
        <div aria-label="Body" className="fd-body">
          <div aria-label="Content" className={cx('fd-content', centered && 'fd-centered', name === 'ScreenRegister' && 'fd-gap-32')}>
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}

function Stepper({ screen, step }: { screen: FigmaScreen; step: number }) {
  return (
    <div aria-label="Stepper" className="fd-stepper">
      <p aria-label="Label" className="fd-t-body2 fd-c-secondary">
        {text(`${screen}/Stepper/label`)}
      </p>
      <div aria-label="Track" className="fd-track">
        {[1, 2, 3, 4].map((n) => (
          <span key={n} aria-label="Segment" className={cx('fd-segment', n <= step && 'fd-done')} />
        ))}
      </div>
    </div>
  )
}

function Header({ screen, spaced }: { screen: FigmaScreen; spaced?: boolean }) {
  return (
    <div aria-label="Header" className={cx('fd-header', spaced && 'fd-pb-8')}>
      <h1 aria-label="Title" className="fd-t-h1 fd-c-primary">
        {text(`${screen}/Header/title`)}
      </h1>
      <p aria-label="Description" className="fd-t-body1 fd-c-secondary">
        {text(`${screen}/Header/description`)}
      </p>
    </div>
  )
}

// A field: the semantic container (BusinessRut…) with the generic Input inside. Empty, so
// the label rests inside the field, where the value would go.
function Field({ name, label, prefix, trailing, className }: { name: string; label: string; prefix?: string; trailing?: ReactNode; className?: string }) {
  return (
    <div aria-label={name} className={cx('fd-field', className)}>
      <div aria-label="Input" className={cx('fd-input', trailing !== undefined && 'fd-input-trailing')}>
        {prefix && (
          <span aria-label="Prefix" className="fd-prefix fd-t-body1 fd-c-brand">
            {prefix}
          </span>
        )}
        <span aria-label="Label" className="fd-label fd-t-body1 fd-c-secondary">
          {label}
        </span>
        {trailing}
      </div>
    </div>
  )
}

// [Text, Link, TextEnd]: three text nodes in a wrapping flex row, one space apart, so they
// come into Figma as three layers in a wrapping auto layout. When the end is punctuation
// (Consent, AcceptTerms), Link and TextEnd go together in Tail: Label › Text, Tail.
function CheckboxField({ name, path, className }: { name: string; path: string; className?: string }) {
  const end = text(`${path}/textEnd`)
  const link = (
    <p aria-label="Link" className="fd-t-body2 fd-link">
      {text(`${path}/link`)}
    </p>
  )
  const textEnd = (
    <p aria-label="TextEnd" className="fd-t-body2 fd-c-primary">
      {end}
    </p>
  )
  return (
    <div aria-label={name} className={cx('fd-field', className)}>
      <div aria-label="Checkbox" className="fd-checkbox">
        <span aria-label="Box" className="fd-box" />
        <div aria-label="Label" className="fd-inline">
          <p aria-label="Text" className="fd-t-body2 fd-c-primary">
            {text(`${path}/text`)}
          </p>
          {/^[.,]/.test(end) ? (
            // A closing period sticks to the link, not underlined: Tail joins them with no gap.
            <div aria-label="Tail" className="fd-tail">
              {link}
              {textEnd}
            </div>
          ) : (
            <>
              {link}
              {textEnd}
            </>
          )}
        </div>
      </div>
    </div>
  )
}

function Button({ name, label, variant = 'primary' }: { name: string; label: string; variant?: 'primary' | 'secondary' }) {
  return (
    <button type="button" aria-label={name} className={cx('fd-button fd-t-button', `fd-button-${variant}`)}>
      {label}
    </button>
  )
}

function ScreenRegister({ device }: { device: Device }) {
  const form = 'ScreenRegister/FormRegister'
  return (
    <Screen name="ScreenRegister" device={device} step={1}>
      <Header screen="ScreenRegister" />
      <div aria-label="FormRegister" className="fd-form fd-gap-16">
        <Field name="BusinessRut" label={text(`${form}/BusinessRut/label`)} />
        <Field name="ApplicantName" label={text(`${form}/ApplicantName/label`)} />
        <Field name="ApplicantRut" label={text(`${form}/ApplicantRut/label`)} />
        <Field name="Phone" label={text(`${form}/Phone/label`)} prefix={text(`${form}/Phone/prefix`)} />
        <Field name="Email" label={text(`${form}/Email/label`)} />
        <CheckboxField name="Consent" path={`${form}/Consent`} className="fd-pt-8 fd-pb-16" />
        <Button name="ButtonContinue" label={text(`${form}/ButtonContinue/label`)} />
      </div>
    </Screen>
  )
}

// The circle is a sibling under the icon (Augusto, 8 nov): primary/main at 12 % layer
// opacity, so the opacity never touches the icon. They overlap with a negative margin,
// since absolute and grid are out.
function ScreenOtp({ device }: { device: Device }) {
  const form = 'ScreenOtp/FormOtp'
  return (
    <Screen name="ScreenOtp" device={device} step={1} centered>
      <div aria-label="Icon" className="fd-icon">
        <span aria-label="Circle" className="fd-circle" />
        <DeviceMobileIcon aria-label="DeviceMobile" className="fd-glyph" />
      </div>
      <Header screen="ScreenOtp" />
      <div aria-label="FormOtp" className="fd-form fd-gap-24 fd-pt-8 fd-centered">
        <div aria-label="OtpCode" className="fd-otp-code">
          {Array.from({ length: 6 }, (_, i) => (
            <span key={i} aria-label="OtpDigit" className="fd-digit" />
          ))}
        </div>
        <p aria-label="Resend" className="fd-t-body2 fd-c-secondary">
          {text(`${form}/Resend/label`)} <span className="fd-c-disabled">{text(`${form}/Resend/countdown`)}</span>
        </p>
        <div aria-label="Actions" className="fd-actions fd-pt-8">
          <Button name="ButtonChangeNumber" label={text(`${form}/ButtonChangeNumber/label`)} variant="secondary" />
          <Button name="ButtonContinue" label={text(`${form}/ButtonContinue/label`)} />
        </div>
      </div>
    </Screen>
  )
}

function ScreenEvaluation({ device }: { device: Device }) {
  const form = 'ScreenEvaluation/FormEvaluation'
  const verified = 'ScreenEvaluation/BusinessVerified'
  return (
    <Screen name="ScreenEvaluation" device={device} step={2}>
      <Header screen="ScreenEvaluation" spaced />
      <div aria-label="BusinessVerified" className="fd-card">
        <CheckCircleIcon aria-label="CheckCircle" weight="fill" className="fd-check" />
        <div aria-label="Text" className="fd-card-text">
          <p aria-label="Title" className="fd-t-subtitle2 fd-c-primary">
            {text(`${verified}/title`)}
          </p>
          <p aria-label="Detail" className="fd-t-body1 fd-c-secondary">
            {text(`${verified}/detail`)}
          </p>
        </div>
      </div>
      <div aria-label="FormEvaluation" className="fd-form fd-gap-8">
        <Field
          name="SiiPassword"
          label={text(`${form}/SiiPassword/label`)}
          className="fd-pb-16"
          trailing={
            // Its accessible name in the approved screen ("Mostrar clave") stays as a tooltip:
            // aria-label is the layer name here.
            <button type="button" aria-label="ShowPassword" title={text(`${form}/SiiPassword/showPassword`)} className="fd-eye">
              <EyeIcon aria-label="Eye" className="fd-eye-glyph" />
            </button>
          }
        />
        <CheckboxField name="AuthorizeSii" path={`${form}/AuthorizeSii`} />
        <CheckboxField name="AcceptTerms" path={`${form}/AcceptTerms`} className="fd-pb-24" />
        <Button name="ButtonContinue" label={text(`${form}/ButtonContinue/label`)} />
      </div>
    </Screen>
  )
}

const screens = { ScreenRegister, ScreenOtp, ScreenEvaluation }

// /figma/<Screen>?device=…: the screen alone on #EDEDED, inside #asset, in Default mode.
// With ?rec=1, nothing else; without it, a link back to the guide.
export default function FigmaScreenPage({ screen, device, rec }: { screen: FigmaScreen; device: Device; rec: boolean }) {
  const ScreenComponent = screens[screen]
  return (
    <main className="fd-page">
      {!rec && (
        <nav className="fd-nav">
          <a href="/portadas">{portadasEs.guide.title}</a>
          <span>
            {screen} · {device}
          </span>
        </nav>
      )}
      <div id="asset" data-mode="default" className="fd-asset">
        <ScreenComponent device={device} />
      </div>
    </main>
  )
}

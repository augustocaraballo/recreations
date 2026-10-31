import { createContext, useContext, type ReactNode } from 'react'
import { stepCount } from '@/data/app-banco'
import { useBankText } from '@/bank/BankScope'
import { cn } from '@/system/lib/utils'

// The cover view (pieces/c1-portadas): the screen without its brand panel, 800 × 800, with
// its main button enabled in the brand's primary. Off everywhere else.
export const CoverContext = createContext(false)
export const useCover = () => useContext(CoverContext)

// Which app the panel speaks for: the account opening, or Cardinal's contact app
// (app-banco.md §7.3), which has its own title and no list of steps.
type Panel = 'account' | 'contact'

// To the right of the content, full height: the bank's photo (from its --bank-photo
// token), then the product text and the full numbered list of steps, the same on every
// screen (app-banco.md §2). No logo: the app is embedded in the bank's site. The photo
// takes the height the text leaves.
//
// `data-node`: each part's layer name in the screen's Figma file, which Fleet's node tree
// mirrors (pieces/c1-arbol-espejo-de-layers.md). It changes nothing on screen.
function BrandPanel({ panel }: { panel: Panel }) {
  const text = useBankText()
  const { title, tagline } = panel === 'contact' ? text.contact.panel : { title: text.panel.product, tagline: text.panel.tagline }
  return (
    <aside data-node="SidebarBrand" className="flex w-[480px] shrink-0 flex-col bg-brand-7 text-white">
      <div className="min-h-0 flex-1 bg-brand-6 bg-(image:--bank-photo) bg-cover bg-(position:--bank-photo-position)" />
      <div className="flex flex-col gap-2 p-10">
        <p className="font-bank-title text-bank-title">{title}</p>
        <p className="text-bank-small">{tagline}</p>
        {panel === 'account' && (
          <ol className="mt-4 flex list-decimal flex-col gap-2 border-t border-white/25 pt-4 pl-5 text-bank-small text-brand-1">
            {text.panel.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        )}
      </div>
    </aside>
  )
}

// "Paso 2 de 4 · Evaluación" over 4 segments: done and current in accent.
function Stepper({ step }: { step: number }) {
  const { stepper } = useBankText()
  const progress = stepper.progress.replace('{n}', String(step)).replace('{total}', String(stepCount))
  return (
    <div data-node="Stepper" className="flex flex-col gap-2">
      <p className="text-bank-small text-gray-7">
        {progress} · {stepper.steps[step - 1]}
      </p>
      <div className="flex gap-1">
        {stepper.steps.map((label, i) => (
          <span key={label} className={cn('h-1 flex-1 rounded-mark', i < step ? 'bg-accent' : 'bg-gray-3')} />
        ))}
      </div>
    </div>
  )
}

type ScreenLayoutProps = {
  // 1-based step of the stepper; without it there is no stepper (ScreenConfirmation, and
  // the one-step contact app).
  step?: number
  panel?: Panel
  // Center the text inside the block (ScreenOtp, ScreenConfirmation); otherwise left.
  centered?: boolean
  children: ReactNode
}

// Content on white with the brand panel on its right, 1280 × 800 (app-banco.md §2). The
// stepper stays on top; below it, the whole block (at most 480 px wide) is centered both
// ways in the space left. The main's 120 px side padding is the minimum margin.
// In the cover view, only the main shows: its 800 px are what the panel leaves, so the
// block, padding and stepper stay as they are.
export function ScreenLayout({ step, panel = 'account', centered = false, children }: ScreenLayoutProps) {
  const cover = useCover()
  return (
    <div className={cn('flex h-[800px] overflow-hidden bg-page', cover ? 'w-[800px]' : 'w-[1280px]')}>
      <main data-node="Main" className="flex flex-1 flex-col px-[120px] py-10">
        {step !== undefined && <Stepper step={step} />}
        <div className="flex flex-1 items-center justify-center">
          <div data-node="Content" className={cn('flex w-full max-w-[480px] flex-col', centered && 'items-center text-center')}>
            {children}
          </div>
        </div>
      </main>
      {!cover && <BrandPanel panel={panel} />}
    </div>
  )
}

export function ScreenTitle({ title, description }: { title: string; description: string }) {
  return (
    <div data-node="Header" className="flex flex-col gap-2">
      <h1 data-node="Title" className="font-bank-title text-bank-title">{title}</h1>
      <p data-node="Description" className="text-bank-body text-gray-7">{description}</p>
    </div>
  )
}

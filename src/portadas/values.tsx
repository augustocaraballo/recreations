import { ArrowUpIcon } from '@phosphor-icons/react'
import type { ReactNode } from 'react'
import { portadasEs } from '@/i18n/portadas-es'
import { cn } from '@/system/lib/utils'

// Colors the spec defines for the covers (docs/portadas-assets.md), outside the scales:
// only these assets use them.
export const coverColors = {
  page: '#EDEDED',
  ink: '#1F1D1B',
  paper: '#FAF9F5',
  send: '#C96442',
  codeKey: '#EAE4DA',
  codeValue: '#9CC3CF',
  codePunctuation: '#9E9992',
}

const floatingShadow = '0 8px 22px rgba(0,0,0,.28), 0 2px 4px rgba(0,0,0,.12)'

// A raw value floating on a cover (c2 and c3): white, 15 px M PLUS 1 Code (or the font it
// names), 8 × 14 padding, radius 6 and a soft shadow. The text is its own element.
export function FloatingValue({ children, swatch, font }: { children: ReactNode; swatch?: string; font?: string }) {
  return (
    <div
      className={cn('inline-flex items-center gap-2 rounded-[6px] bg-white px-3.5 py-2 text-[15px] leading-6', !font && 'font-code')}
      style={{ color: coverColors.ink, boxShadow: floatingShadow, fontFamily: font }}
    >
      {swatch && <span className="size-4 shrink-0 rounded-[3px]" style={{ background: swatch }} />}
      <span>{children}</span>
    </div>
  )
}

// The box where Augusto writes to Claude (c2-encargo): a generic message box, not Claude's
// interface. #logo is an empty 24 × 24 slot; Augusto places the official logo in Figma.
export function Brief({ written }: { written: boolean }) {
  const brief = portadasEs.brief
  return (
    <div
      className="flex w-[560px] items-end gap-3 rounded-[20px] border border-gray-3 px-4 py-4 font-site text-[16px] leading-6"
      style={{ background: coverColors.paper, color: coverColors.ink }}
    >
      <div id="logo" className="size-6 shrink-0 self-start" />
      <div className="flex min-h-12 flex-1 items-start">
        {written && <span id="brief-text">{brief.written}</span>}
        <span id="caret" className="mt-0.5 h-5 w-[2px] shrink-0" style={{ background: coverColors.ink }} />
      </div>
      <div
        role="img"
        aria-label={brief.send}
        className="grid size-8 shrink-0 place-items-center rounded-full text-white"
        style={{ background: coverColors.send }}
      >
        <ArrowUpIcon size={16} weight="bold" />
      </div>
    </div>
  )
}

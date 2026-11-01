import { CaretDownIcon, CheckIcon } from '@phosphor-icons/react'
import { banks } from '@/data/app-banco'
import { t } from '@/i18n'
import { cn } from '@/system/lib/utils'

export type Mode = 'default' | 'norte' | 'cardinal'
export const modes: Mode[] = ['default', 'norte', 'cardinal']

function modeName(mode: Mode) {
  return mode === 'default' ? t.fleet.flowView.variables.defaultMode : banks[mode].name
}

// The mode select of c1-instanciar-y-cambiar-banco's Variables tab (its Field and its
// 152 px trigger, at 13 px), drawn static: the plugin captures one state at a time, and a
// Radix select open for real would lock the page. Classes are the ones of
// src/system/ui/select.tsx. The label is the one string that follows `?lang`.
export function ModeSelect({ value, open = false }: { value: Mode; open?: boolean }) {
  return (
    <div className="flex w-38 flex-col gap-1">
      <span className="text-label text-gray-7">{t.fleet.flowView.variables.mode}</span>
      <div className="flex h-8 w-full items-center justify-between gap-2 rounded-sm border border-gray-3 bg-white px-3 text-caption whitespace-nowrap text-gray-8">
        <span>{modeName(value)}</span>
        <CaretDownIcon size={16} className="shrink-0 text-gray-7" />
      </div>
      {open && (
        <div className="w-full rounded-md bg-white p-1 text-caption text-gray-8 shadow-md">
          {modes.map((mode) => (
            <div
              key={mode}
              className={cn('relative flex h-8 items-center rounded-sm pr-8 pl-2', mode === value && 'bg-gray-1')}
            >
              <span>{modeName(mode)}</span>
              {mode === value && <CheckIcon size={16} className="absolute right-2 text-gray-7" />}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

// A generic arrow pointer, drawn for the covers (not any system's): black with a white
// edge, 24 px tall.
export function Cursor() {
  return (
    <svg width="17" height="24" viewBox="0 0 17 24" fill="none" aria-hidden="true">
      <path
        d="M2 1.5V19.5L6.4 15.6L9.2 22L12 20.8L9.3 14.6H15L2 1.5Z"
        fill="#000"
        stroke="#fff"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  )
}

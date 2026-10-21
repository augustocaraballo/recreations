import { CaretDownIcon } from '@phosphor-icons/react'
import type * as React from 'react'
import { cn } from '@/system/lib/utils'

type FilterButtonProps = React.ComponentProps<'button'> & {
  label: string
  // An applied value, already summarized: shown as "Label: value".
  value?: string
}

export function FilterButton({ label, value, className, ...props }: FilterButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex h-8 shrink-0 items-center gap-1 rounded-sm border px-3 text-body whitespace-nowrap outline-none',
        value ? 'border-royal-3 bg-royal-1 text-royal-7' : 'border-gray-3 bg-white text-gray-8',
        className,
      )}
      {...props}
    >
      {value ? `${label}: ${value}` : label}
      <CaretDownIcon size={16} className={value ? undefined : 'text-gray-7'} />
    </button>
  )
}

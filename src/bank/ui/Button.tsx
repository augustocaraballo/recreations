import type { ReactNode } from 'react'
import { cn } from '@/system/lib/utils'

type ButtonProps = {
  variant?: 'primary' | 'secondary'
  disabled?: boolean
  className?: string
  // Its layer name in the screen's Figma file (see ScreenLayout), as data-node.
  node?: string
  children: ReactNode
}

// The bank's button height and radius (app-banco.md §3). Drawn only: no screen wires a click.
export function Button({ variant = 'primary', disabled = false, className, node, children }: ButtonProps) {
  return (
    <button
      type="button"
      data-node={node}
      disabled={disabled}
      className={cn(
        'inline-flex h-(--bank-button-height) min-w-[160px] items-center justify-center rounded-button px-6 disabled:pointer-events-none text-bank-button whitespace-nowrap',
        variant === 'primary' && 'bg-primary text-on-primary hover:bg-primary-hover active:bg-primary-pressed',
        variant === 'secondary' && 'border border-gray-4 bg-white text-gray-9',
        disabled && 'bg-gray-3 text-gray-6',
        className,
      )}
    >
      {children}
    </button>
  )
}

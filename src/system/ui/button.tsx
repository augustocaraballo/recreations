import { cva, type VariantProps } from 'class-variance-authority'
import { Slot } from 'radix-ui'
import type * as React from 'react'
import { cn } from '@/system/lib/utils'

// Only the variants a piece uses.
const buttonVariants = cva(
  'inline-flex h-8 shrink-0 items-center justify-center gap-2 rounded-sm px-3 text-body whitespace-nowrap outline-none focus-visible:ring-2 focus-visible:ring-sky-5 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        primary: 'bg-sky-6 text-white hover:bg-sky-7',
        secondary: 'border border-gray-3 bg-white text-gray-8 hover:bg-gray-1',
        destructive: 'bg-red-6 text-white hover:bg-red-7',
        ghost: 'text-gray-8 hover:bg-gray-1',
      },
    },
    defaultVariants: {
      variant: 'primary',
    },
  },
)

function Button({
  className,
  variant,
  asChild = false,
  ...props
}: React.ComponentProps<'button'> & VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : 'button'
  return <Comp data-slot="button" className={cn(buttonVariants({ variant, className }))} {...props} />
}

export { Button, buttonVariants }

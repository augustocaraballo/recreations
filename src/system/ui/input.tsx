import type * as React from 'react'
import { cn } from '@/system/lib/utils'

function Input({ className, ...props }: React.ComponentProps<'input'>) {
  return (
    <input
      data-slot="input"
      className={cn(
        'h-8 w-full min-w-0 rounded-sm border border-gray-3 bg-white px-3 text-body text-gray-8 outline-none placeholder:text-gray-5 focus-visible:ring-2 focus-visible:ring-sky-5',
        className,
      )}
      {...props}
    />
  )
}

export { Input }

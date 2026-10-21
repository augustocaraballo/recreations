import type * as React from 'react'
import { cn } from '@/system/lib/utils'

export function Table({ className, ...props }: React.ComponentProps<'table'>) {
  return (
    <table
      className={cn('w-full border-collapse text-left whitespace-nowrap tabular-nums', className)}
      {...props}
    />
  )
}

export function TableHead({ className, ...props }: React.ComponentProps<'th'>) {
  return (
    <th
      className={cn('h-9 border-b border-gray-3 bg-gray-1 px-3 text-label text-gray-7', className)}
      {...props}
    />
  )
}

type TableRowProps = React.ComponentProps<'tr'> & {
  // 52 px when a cell has two lines, 44 px otherwise.
  twoLine?: boolean
}

export function TableRow({ className, twoLine = false, ...props }: TableRowProps) {
  return (
    <tr
      className={cn('border-b border-gray-3 hover:bg-gray-1', twoLine ? 'h-13' : 'h-11', className)}
      {...props}
    />
  )
}

export function TableCell({ className, ...props }: React.ComponentProps<'td'>) {
  return <td className={cn('px-3 text-body text-gray-8', className)} {...props} />
}

type TwoLineCellProps = {
  primary: React.ReactNode
  secondary: React.ReactNode
}

export function TwoLineCell({ primary, secondary }: TwoLineCellProps) {
  return (
    <div className="flex flex-col">
      <span className="text-heading-sm text-gray-9">{primary}</span>
      <span className="text-body text-gray-7">{secondary}</span>
    </div>
  )
}

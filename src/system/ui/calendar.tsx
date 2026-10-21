import { CaretLeftIcon, CaretRightIcon } from '@phosphor-icons/react'
import type * as React from 'react'
import { DayPicker, getDefaultClassNames, type DayButton } from 'react-day-picker'
import { cn } from '@/system/lib/utils'

// Weeks start on Monday in both languages; days of other months are hidden.
function Calendar({
  className,
  classNames,
  showOutsideDays = false,
  weekStartsOn = 1,
  components,
  ...props
}: React.ComponentProps<typeof DayPicker>) {
  const defaults = getDefaultClassNames()

  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      weekStartsOn={weekStartsOn}
      className={cn('w-fit tabular-nums', className)}
      classNames={{
        root: cn('w-fit', defaults.root),
        months: cn('relative flex', defaults.months),
        month: cn('flex flex-col gap-2', defaults.month),
        nav: cn('absolute inset-x-0 top-0 flex items-center justify-between', defaults.nav),
        button_previous: cn(
          'flex size-8 items-center justify-center rounded-sm text-gray-7 hover:bg-gray-1',
          defaults.button_previous,
        ),
        button_next: cn(
          'flex size-8 items-center justify-center rounded-sm text-gray-7 hover:bg-gray-1',
          defaults.button_next,
        ),
        month_caption: cn('flex h-8 items-center justify-center', defaults.month_caption),
        caption_label: cn('text-heading-sm text-gray-9', defaults.caption_label),
        month_grid: cn('border-collapse', defaults.month_grid),
        weekdays: cn('flex', defaults.weekdays),
        weekday: cn('flex h-6 w-8 items-center justify-center text-caption text-gray-6', defaults.weekday),
        week: cn('flex', defaults.week),
        day: cn('size-8 p-0 text-center', defaults.day),
        range_start: cn('rounded-l-sm bg-sky-1', defaults.range_start),
        range_middle: cn('bg-sky-1', defaults.range_middle),
        range_end: cn('rounded-r-sm bg-sky-1', defaults.range_end),
        hidden: cn('invisible', defaults.hidden),
        ...classNames,
      }}
      components={{
        Chevron: ({ orientation }) =>
          orientation === 'left' ? <CaretLeftIcon size={16} /> : <CaretRightIcon size={16} />,
        DayButton: CalendarDayButton,
        ...components,
      }}
      {...props}
    />
  )
}

function CalendarDayButton({ className, day: _day, modifiers, ...props }: React.ComponentProps<typeof DayButton>) {
  const edge = modifiers.range_start || modifiers.range_end
  return (
    <button
      className={cn(
        'flex size-8 items-center justify-center rounded-sm text-body text-gray-8 outline-none',
        edge ? 'bg-sky-6 text-white' : modifiers.range_middle ? 'text-gray-9' : 'hover:bg-gray-1',
        className,
      )}
      {...props}
    />
  )
}

export { Calendar }

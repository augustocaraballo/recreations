import type { DateRange, DayPickerLocale } from 'react-day-picker'
import { Calendar } from '@/system/ui/calendar'

type DateRangePanelProps = {
  shortcuts: string[]
  month: Date
  range: DateRange
  locale: DayPickerLocale
}

// Content of a date filter's popover: shortcuts on the left, one month on the right.
// No apply button: filters are applied together from the filter row.
export function DateRangePanel({ shortcuts, month, range, locale }: DateRangePanelProps) {
  return (
    <div className="flex">
      <ul className="flex w-40 flex-col gap-1 border-r border-gray-3 p-2">
        {shortcuts.map((shortcut) => (
          <li key={shortcut}>
            <button className="flex h-8 w-full items-center rounded-sm px-2 text-body text-gray-8 hover:bg-gray-1">
              {shortcut}
            </button>
          </li>
        ))}
      </ul>
      <Calendar className="p-3" mode="range" selected={range} month={month} locale={locale} />
    </div>
  )
}

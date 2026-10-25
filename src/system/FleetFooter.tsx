import { CodeIcon, PlayIcon } from '@phosphor-icons/react'
import { environments } from '@/data/fleet'
import { t } from '@/i18n'
import { Button } from '@/system/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/system/ui/select'

// The bar under the canvas, across the whole view (fleet.md §1.4): Test bench on the
// left; DevTools, the environment ("dev"), Compilar and Guardar on the right. Drawn only.
// The environment select opens upward: the footer is at the bottom of the view.
export function FleetFooter() {
  const footer = t.fleet.footer

  return (
    <footer className="flex shrink-0 items-center gap-2 border-t border-gray-3 bg-white px-4 py-3">
      <Button variant="ghost">
        <PlayIcon size={16} className="text-gray-7" />
        {footer.testBench}
      </Button>
      <Button variant="ghost" className="ml-auto">
        <CodeIcon size={16} className="text-gray-7" />
        {footer.devTools}
      </Button>
      <Select defaultValue={environments[0]}>
        <SelectTrigger className="w-24">
          <SelectValue />
        </SelectTrigger>
        <SelectContent side="top">
          {environments.map((environment) => (
            <SelectItem key={environment} value={environment}>
              {environment}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Button variant="secondary">{footer.compile}</Button>
      <Button>{footer.save}</Button>
    </footer>
  )
}

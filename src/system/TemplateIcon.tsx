import { PuzzlePieceIcon } from '@phosphor-icons/react'
import { cn } from '@/system/lib/utils'

// The type icon of a template or an instance of one (DESIGN.md › Íconos): the puzzle piece,
// outline, in royal 5, in place of the flow icon. Nothing else marks it.
export function TemplateIcon({ size = 16, className }: { size?: number; className?: string }) {
  return <PuzzlePieceIcon size={size} className={cn('shrink-0 text-royal-5', className)} />
}

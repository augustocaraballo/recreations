import { useEffect, useState } from 'react'
import { lang, t } from '@/i18n'
import { Frame } from './Frame'
import type { Piece } from './pieces'

type StageProps = {
  piece: Piece
  rec: boolean
}

function isTyping(target: EventTarget | null) {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))
  )
}

export function Stage({ piece, rec }: StageProps) {
  // Changing the key remounts the piece, so R brings back its initial state.
  const [take, setTake] = useState(0)

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key.toLowerCase() !== 'r') return
      if (event.metaKey || event.ctrlKey || event.altKey || isTyping(event.target)) return
      ;(document.activeElement as HTMLElement | null)?.blur()
      setTake((n) => n + 1)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const Content = piece.default
  const frame = (
    <Frame height={piece.frame.height} width={piece.frame.width} variant={piece.frame.variant}>
      <Content key={take} />
    </Frame>
  )

  if (rec) {
    return <main className="grid min-h-screen place-items-center bg-white p-16">{frame}</main>
  }

  return (
    <main className="flex min-h-screen flex-col items-center gap-6 bg-gray-2 p-8">
      <nav className="flex items-center gap-4 text-body" style={{ width: piece.frame.width ?? 1040 }}>
        <a className="text-royal-5 hover:text-royal-6" href="/">
          {t.stage.index}
        </a>
        <span className="text-gray-7">{piece.id}</span>
        <span className="ml-auto flex gap-3">
          {(['es', 'en'] as const).map((code) => (
            <a
              key={code}
              href={`/${piece.id}${code === 'en' ? '?lang=en' : ''}`}
              className={code === lang ? 'font-semibold text-gray-9' : 'text-royal-5 hover:text-royal-6'}
            >
              {code}
            </a>
          ))}
        </span>
      </nav>
      {frame}
    </main>
  )
}

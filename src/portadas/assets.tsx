import type { ReactNode } from 'react'
import { Frame } from '@/stage/Frame'
import { pieces } from '@/stage/pieces'
import { Cursor, ModeSelect, modes, type Mode } from './c1'
import { RequestsTable, Snippet } from './c3'
import { CardinalSite, siteWidth } from './CardinalSite'
import { c2Values, snippet } from './data'
import { Brief, FloatingValue } from './values'

// 'figma': a finished piece served alone for the HTML-to-Figma plugin, not part of a cover.
export type Cover = 'c1' | 'c2' | 'c3' | 'figma'

// One asset of the covers (docs/portadas-assets.md): its URL is /portadas/<id>, and each
// state is ?state=<key> (the first is the default). `bilingual`: only the mode selector
// and the Figma pieces have a ?lang=en version; everything else is Spanish in both languages.
export type Asset = {
  id: string
  cover: Cover
  states?: readonly string[]
  bilingual?: boolean
  render: (state: string) => ReactNode
}

// The browser around the site (c2-sitio-cardinal): a gray bar with three dots and an
// empty address bar (no domain: it could exist), and a 1440 × 900 view from the top.
function Browser() {
  return (
    <div className="overflow-hidden rounded-t-lg border border-gray-3 bg-white" style={{ width: siteWidth + 2 }}>
      <div className="flex h-11 items-center gap-4 border-b border-gray-3 bg-gray-2 px-4">
        <div className="flex gap-2">
          {[0, 1, 2].map((i) => (
            <span key={i} className="size-3 rounded-full bg-gray-4" />
          ))}
        </div>
        <div className="h-7 w-[560px] rounded-full bg-white" />
      </div>
      <div className="h-[900px] overflow-hidden">
        <CardinalSite />
      </div>
    </div>
  )
}

// A finished piece as an asset: its frame (field included, as its own element) and its
// content, exactly as the export renders them, without the Stage around it.
function pieceAsset(id: string): Asset {
  const piece = pieces.find((p) => p.id === id)!
  const Content = piece.default
  return {
    id,
    cover: 'figma',
    bilingual: true,
    render: () => (
      <Frame height={piece.frame.height} width={piece.frame.width} variant={piece.frame.variant}>
        <Content />
      </Frame>
    ),
  }
}

export const assets: Asset[] = [
  {
    id: 'c1-selector-cerrado',
    cover: 'c1',
    states: modes,
    bilingual: true,
    render: (state) => <ModeSelect value={state as Mode} />,
  },
  {
    id: 'c1-selector-abierto',
    cover: 'c1',
    states: modes,
    bilingual: true,
    render: (state) => <ModeSelect value={state as Mode} open />,
  },
  { id: 'c1-cursor', cover: 'c1', render: () => <Cursor /> },
  {
    id: 'c2-encargo',
    cover: 'c2',
    states: ['vacio', 'escrito'],
    render: (state) => <Brief written={state === 'escrito'} />,
  },
  { id: 'c2-sitio-cardinal', cover: 'c2', render: () => <Browser /> },
  { id: 'c2-sitio-cardinal-completo', cover: 'c2', render: () => <CardinalSite /> },
  {
    id: 'c2-valor-tipografia',
    cover: 'c2',
    render: () => <FloatingValue font={`'${c2Values.tipografia}', serif`}>{c2Values.tipografia}</FloatingValue>,
  },
  {
    id: 'c2-valor-color',
    cover: 'c2',
    render: () => <FloatingValue swatch={c2Values.color}>{c2Values.color}</FloatingValue>,
  },
  { id: 'c2-valor-radio', cover: 'c2', render: () => <FloatingValue>{c2Values.radio}</FloatingValue> },
  { id: 'c3-snippet', cover: 'c3', render: () => <Snippet /> },
  ...snippet.map(
    (entry): Asset => ({
      id: `c3-valor-${entry.key}`,
      cover: 'c3',
      render: () => <FloatingValue>{entry.value}</FloatingValue>,
    }),
  ),
  {
    id: 'c3-tabla',
    cover: 'c3',
    states: ['vacia', 'llena'],
    render: (state) => <RequestsTable filled={state === 'llena'} />,
  },
  pieceAsset('c1-dos-versiones-plantilla'),
]

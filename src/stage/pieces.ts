import type { ComponentType } from 'react'

type PieceModule = {
  default: ComponentType
  // width: 1040 by default; 1280 for the panoramic exception (DESIGN.md).
  frame: { height?: number; width?: number; variant?: 'sheet' | 'loose' | 'field' | 'bare' | 'plain' }
}

export type Piece = PieceModule & { id: string }

// Every folder in src/pieces/ with an index.tsx is a piece; no registry to keep.
const modules = import.meta.glob<PieceModule>('../pieces/*/index.tsx', { eager: true })

export const pieces: Piece[] = Object.entries(modules)
  .map(([path, mod]) => ({ ...mod, id: path.split('/')[2] }))
  .sort((a, b) => a.id.localeCompare(b.id))

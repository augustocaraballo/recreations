import type { CSSProperties } from 'react'
import { portadasEs } from '@/i18n/portadas-es'
import { coverColors } from './values'

const test = portadasEs.nameTest

// The two CSS variables the last box binds to, named like their Figma variables in the
// `styles` collection, to see whether the plugin links them by name (codeSyntax).
const variables = {
  '--palette-primary-main': '#2B96D3',
  '--button-borderRadius': '8px',
} as CSSProperties

// One plain box with display flex, to see whether it comes in as auto layout.
const box = 'flex items-center gap-2 rounded-sm border border-gray-3 bg-white px-4 py-3 text-body text-gray-9'

// /figma/prueba-nombres: which attribute the Figma plugin uses to name a layer. Each box
// is named one way; the sixth has nothing, for the default name. All boxes are plain JSX
// in this one component, so the React component name is the same for all of them.
export function NameTestPage({ rec }: { rec: boolean }) {
  return (
    <main className="flex min-h-screen flex-col items-center gap-6 p-16" style={{ background: coverColors.page }}>
      {!rec && (
        <nav className="flex gap-4 self-stretch text-body">
          <a className="text-royal-5 hover:text-royal-6" href="/portadas">
            {portadasEs.guide.title}
          </a>
          <span className="text-gray-7">{test.title}</span>
        </nav>
      )}
      <div className="grid flex-1 place-items-center">
        <div id="asset" className="flex w-[320px] flex-col gap-3" style={variables}>
          <div id="CajaId" className={box}>
            {test.boxes[0]}
          </div>
          <div aria-label="CajaAria" className={box}>
            {test.boxes[1]}
          </div>
          <div title="CajaTitle" className={box}>
            {test.boxes[2]}
          </div>
          <div role="group" aria-label="CajaRole" className={box}>
            {test.boxes[3]}
          </div>
          <div id="CajaIdGana" aria-label="CajaAriaPierde" className={box}>
            {test.boxes[4]}
          </div>
          <div className={box}>{test.boxes[5]}</div>
          <div className="flex items-center gap-2 rounded-(--button-borderRadius) bg-(--palette-primary-main) px-4 py-3 text-body text-white">
            {test.boxes[6]}
          </div>
        </div>
      </div>
    </main>
  )
}

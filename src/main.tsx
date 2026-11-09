import '@fontsource/poppins/400.css'
import '@fontsource/poppins/600.css'
import '@fontsource/manrope/400.css'
import '@fontsource/manrope/600.css'
import '@fontsource/manrope/700.css'
import '@fontsource/source-serif-4/600.css'
import '@fontsource/ibm-plex-sans/400.css'
import '@fontsource/ibm-plex-sans/600.css'
import '@fontsource/hanken-grotesk/400.css'
import '@fontsource/hanken-grotesk/600.css'
import '@fontsource/m-plus-1-code/latin-400.css'
import '@fontsource/m-plus-1-code/latin-ext-400.css'
import './system/index.css'

import { lazy, StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import { deviceOf, fleetVariablesRoute, isFigmaScreen } from './figma/routes'
import { lang } from './i18n'
import { assets } from './portadas/assets'
import { NameTestPage } from './portadas/NameTest'
import { AssetPage, CardinalSitePage, Guide } from './portadas/Portadas'
import { Index } from './stage/Index'
import { pieces } from './stage/pieces'
import { Stage } from './stage/Stage'

// No router: the first path segment is the piece id, the query string holds the mode.
// Fixed routes come first (docs/portadas-assets.md): /portadas[/<asset>],
// /sitio-cardinal, /figma/prueba-nombres (docs/figma-archivo-design-system.md §7) and
// /figma/<Screen>?device=… (§8) and /figma/c1-espejo-fleet (pieces/c1-espejo-de-variables.md). They are not pieces, so the piece index and the capture
// scripts skip them. The /figma screens load lazily: their CSS stays out of the pieces' bundle.
const [id, sub] = location.pathname.split('/').slice(1)
const query = new URLSearchParams(location.search)
const rec = query.get('rec') === '1'
const piece = pieces.find((p) => p.id === id)
const FigmaScreenPage = lazy(() => import('./figma/Screens'))
const FleetVariablesPage = lazy(() => import('./figma/FleetVariables'))
const asset = id === 'portadas' && sub ? assets.find((a) => a.id === sub) : undefined

function Root() {
  if (id === 'sitio-cardinal') return <CardinalSitePage />
  if (id === 'figma' && sub === 'prueba-nombres') return <NameTestPage rec={rec} />
  if (id === 'figma' && sub === fleetVariablesRoute)
    return (
      <Suspense>
        <FleetVariablesPage rec={rec} />
      </Suspense>
    )
  if (id === 'figma' && isFigmaScreen(sub))
    return (
      <Suspense>
        <FigmaScreenPage screen={sub} device={deviceOf(query.get('device'))} rec={rec} />
      </Suspense>
    )
  if (id === 'portadas') return asset ? <AssetPage asset={asset} rec={rec} /> : <Guide />
  return piece ? <Stage piece={piece} rec={rec} /> : <Index missing={id || undefined} />
}

document.documentElement.lang = lang

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Root />
  </StrictMode>,
)

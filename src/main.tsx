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
import './system/index.css'

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { lang } from './i18n'
import { Index } from './stage/Index'
import { pieces } from './stage/pieces'
import { Stage } from './stage/Stage'

// No router: the first path segment is the piece id, the query string holds the mode.
const id = location.pathname.split('/')[1]
const rec = new URLSearchParams(location.search).get('rec') === '1'
const piece = pieces.find((p) => p.id === id)

document.documentElement.lang = lang

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {piece ? <Stage piece={piece} rec={rec} /> : <Index missing={id || undefined} />}
  </StrictMode>,
)

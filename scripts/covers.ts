// The case 1 covers (pieces/c1-portadas): seven screen and brand pairs, in es and en, at 2x.
//   npm run covers   →   exports/portadas/<lang>/<Screen>-<brand>.png (1600 × 1600)
// The pairs are the piece's `covers`, so the URLs and the files never drift apart.
import { mkdirSync } from 'node:fs'
import { chromium } from 'playwright'
import { createServer } from 'vite'

const server = await createServer({ logLevel: 'error', server: { port: 5199 } })
await server.listen()
const base = server.resolvedUrls!.local[0]
const { covers } = (await server.ssrLoadModule('/src/pieces/c1-portadas/covers.ts')) as {
  covers: { screen: string; bank: string }[]
}
const browser = await chromium.launch()

try {
  for (const lang of ['es', 'en']) {
    const dir = `exports/portadas/${lang}`
    mkdirSync(dir, { recursive: true })
    for (const { screen, bank } of covers) {
      const page = await browser.newPage({ viewport: { width: 1200, height: 1200 }, deviceScaleFactor: 2 })
      await page.goto(`${base}c1-portadas?rec=1&lang=${lang}&screen=${screen}&bank=${bank}`)
      const frame = page.locator('[data-frame]')
      await frame.waitFor()
      await page.evaluate('document.fonts.ready') // runs in the browser
      const path = `${dir}/${screen}-${bank}.png`
      await frame.screenshot({ path, animations: 'disabled' })
      await page.close()
      console.log(`Wrote ${path}`)
    }
  }
} finally {
  await browser.close()
  await server.close()
}

// Screenshots of a piece's frame in recording mode.
//   npm run shot <id>                 1x, es + en, to exports/_review/<id>-<lang>.png
//   npm run capture <id> [--lang en]  1600 px wide, to exports/<lang>/<id>.png
import { existsSync, mkdirSync } from 'node:fs'
import { chromium } from 'playwright'
import { createServer } from 'vite'

const args = process.argv.slice(2)
const review = args.includes('--review')
const langIndex = args.indexOf('--lang')
const lang = langIndex >= 0 ? args[langIndex + 1] : 'es'
const id = args.find((arg, i) => !arg.startsWith('--') && (langIndex < 0 || i !== langIndex + 1))

if (!id || !existsSync(`src/pieces/${id}/index.tsx`)) {
  console.error(`Unknown piece: ${id ?? '(none)'}`)
  process.exit(1)
}
if (lang !== 'es' && lang !== 'en') {
  console.error(`Unknown language: ${lang}`)
  process.exit(1)
}

const jobs = review
  ? (['es', 'en'] as const).map((l) => ({ lang: l, path: `exports/_review/${id}-${l}.png` }))
  : [{ lang, path: `exports/${lang}/${id}.png` }]
// The frame is 1040 px wide at 1x (src/stage/Frame.tsx); final PNGs are 1600 px wide.
const scale = review ? 1 : 1600 / 1040

const server = await createServer({ logLevel: 'error', server: { port: 5199 } })
await server.listen()
const base = server.resolvedUrls!.local[0]
const browser = await chromium.launch()

try {
  for (const job of jobs) {
    const page = await browser.newPage({
      viewport: { width: 1400, height: 1400 },
      deviceScaleFactor: scale,
    })
    await page.goto(`${base}${id}?rec=1&lang=${job.lang}`)
    const frame = page.locator('[data-frame]')
    await frame.waitFor()
    await page.evaluate('document.fonts.ready') // runs in the browser
    mkdirSync(job.path.slice(0, job.path.lastIndexOf('/')), { recursive: true })
    await frame.screenshot({ path: job.path, animations: 'disabled' })
    await page.close()
    console.log(`Wrote ${job.path}`)
  }
} finally {
  await browser.close()
  await server.close()
}

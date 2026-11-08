import { banks } from '@/data/app-banco'
import { t } from '@/i18n'
import { portadasEs } from '@/i18n/portadas-es'
import { devices, figmaScreens, figmaUrl } from '@/figma/routes'
import { covers } from '@/pieces/c1-portadas/covers'
import { Table, TableCell, TableHead } from '@/system/Table'
import { assets, type Asset, type Cover } from './assets'
import { CardinalSite } from './CardinalSite'
import { coverVariables } from './data'
import { coverColors } from './values'

const guide = portadasEs.guide

// /portadas/<id>: one asset alone, centered on #EDEDED (not part of the asset), inside
// #asset, at its native size. With ?rec=1, nothing else; without it, a link back to the guide.
export function AssetPage({ asset, rec }: { asset: Asset; rec: boolean }) {
  const query = new URLSearchParams(location.search)
  const state = asset.states?.find((s) => s === query.get('state')) ?? asset.states?.[0] ?? ''
  return (
    <main className="flex min-h-screen flex-col items-center gap-6 p-16" style={{ background: coverColors.page }}>
      {!rec && (
        <nav className="flex gap-4 self-stretch text-body">
          <a className="text-royal-5 hover:text-royal-6" href="/portadas">
            {guide.title}
          </a>
          <span className="text-gray-7">
            {asset.id}
            {state && ` · ${state}`}
          </span>
        </nav>
      )}
      <div className="grid flex-1 place-items-center">
        <div id="asset" className="flex">
          {asset.render(state)}
        </div>
      </div>
    </main>
  )
}

// /sitio-cardinal: the whole Banco Cardinal home, as a page of its own.
export function CardinalSitePage() {
  return (
    <main className="flex min-h-screen justify-center bg-white">
      <CardinalSite />
    </main>
  )
}

function stateLabel(state: string) {
  if (state === 'default') return t.fleet.flowView.variables.defaultMode
  if (state === 'norte' || state === 'cardinal') return banks[state].name
  return guide.states[state as keyof typeof guide.states] ?? state
}

function Links({ asset }: { asset: Asset }) {
  const langs = asset.bilingual ? (['es', 'en'] as const) : (['es'] as const)
  const urls = (asset.states ?? ['']).flatMap((state) =>
    langs.map((lang) => {
      const params = new URLSearchParams({ rec: '1' })
      if (state) params.set('state', state)
      if (lang === 'en') params.set('lang', 'en')
      return { key: `${state}-${lang}`, label: [stateLabel(state), asset.bilingual && lang].filter(Boolean).join(' · '), href: `/portadas/${asset.id}?${params}` }
    }),
  )
  return <LinkRow name={asset.id} urls={urls} />
}

type Url = { key: string; label: string; href: string }

function LinkRow({ name, urls }: { name: string; urls: Url[] }) {
  return (
    <li className="flex min-h-11 items-center gap-4 py-2 text-body">
      <span className="w-64 shrink-0 text-gray-9">{name}</span>
      <span className="flex flex-wrap gap-x-4 gap-y-1">
        {urls.map((url) => (
          <a key={url.key} className="text-royal-5 hover:text-royal-6" href={url.href} title={url.href}>
            {url.label || url.href}
          </a>
        ))}
      </span>
    </li>
  )
}

// The c1-portadas screens, Spanish only (the English PNGs stay in the repo, not in the guide).
function screenUrls(pairs: readonly { screen: string; bank: string }[]) {
  return pairs.map(({ screen, bank }) => ({
    key: `${screen}-${bank}`,
    label: `${screen} · ${stateLabel(bank)}`,
    href: `/c1-portadas?rec=1&screen=${screen}&bank=${bank}`,
  }))
}

const isRegister = (c: { screen: string }) => c.screen === 'ScreenRegister'

// /portadas: the capture guide, grouped by cover.
export function Guide() {
  const group = (cover: Cover) => assets.filter((a) => a.cover === cover)
  return (
    <main className="mx-auto flex max-w-[1040px] flex-col gap-8 p-8">
      <div className="flex flex-col gap-2">
        <a className="text-body text-royal-5 hover:text-royal-6" href="/">
          {guide.back}
        </a>
        <h1 className="text-heading-lg text-gray-9">{guide.title}</h1>
        <p className="text-body text-gray-7">{guide.intro}</p>
      </div>

      {(['c1', 'c2', 'c3', 'figma'] as const).map((cover) => (
        <section key={cover} className="flex flex-col gap-2">
          <h2 className="text-heading-md text-gray-9">{guide.covers[cover]}</h2>
          <ul className="flex flex-col divide-y divide-gray-3 border-y border-gray-3">
            {group(cover).map((asset) => (
              <Links key={asset.id} asset={asset} />
            ))}
            {cover === 'figma' && (
              <LinkRow
                name={portadasEs.nameTest.title}
                urls={[{ key: 'name-test', label: '/figma/prueba-nombres?rec=1', href: '/figma/prueba-nombres?rec=1' }]}
              />
            )}
            {cover === 'c1' && <LinkRow name={guide.screens} urls={screenUrls(covers.filter((c) => !(isRegister(c) && c.bank === 'cardinal')))} />}
            {cover === 'c2' && (
              <>
                <LinkRow name={guide.site} urls={[{ key: 'site', label: '/sitio-cardinal', href: '/sitio-cardinal' }]} />
                <LinkRow
                  name={guide.formPreview}
                  urls={screenUrls(covers.filter((c) => isRegister(c) && c.bank !== 'norte'))}
                />
              </>
            )}
          </ul>
          {cover === 'c2' && <VariablesTable />}
        </section>
      ))}

      {/* The capture routes of the "Multibrand Design System" file, in Default mode. */}
      <section className="flex flex-col gap-2">
        <h2 className="text-heading-md text-gray-9">{guide.designSystem}</h2>
        <ul className="flex flex-col divide-y divide-gray-3 border-y border-gray-3">
          {figmaScreens.map((screen) => (
            <LinkRow key={screen} name={screen} urls={devices.map((device) => ({ key: device, label: device, href: figmaUrl(screen, device) }))} />
          ))}
        </ul>
      </section>
    </main>
  )
}

// The variables seen on the c2 cover, as plain data for Augusto to add the mode columns
// in Figma by hand. Not Figma's interface.
function VariablesTable() {
  return (
    <div className="mt-6 flex flex-col gap-2">
      <h3 className="text-heading-sm text-gray-9">{guide.variables.title}</h3>
      <p className="text-body text-gray-7">{guide.variables.note}</p>
      <Table className="font-code">
        <thead>
          <tr>
            <TableHead>{guide.variables.name}</TableHead>
            <TableHead>{guide.variables.type}</TableHead>
            <TableHead>{t.fleet.flowView.variables.defaultMode}</TableHead>
            <TableHead>{banks.norte.name}</TableHead>
            <TableHead>{banks.cardinal.name}</TableHead>
          </tr>
        </thead>
        <tbody>
          {coverVariables.map((v) => (
            <tr key={v.name} className="h-11 border-b border-gray-3">
              <TableCell>{v.name}</TableCell>
              <TableCell>{v.type}</TableCell>
              <TableCell>{v.default}</TableCell>
              <TableCell>{v.norte}</TableCell>
              <TableCell>{v.cardinal}</TableCell>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  )
}

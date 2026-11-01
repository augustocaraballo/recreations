import {
  ArrowRightIcon,
  BankIcon,
  CarIcon,
  CreditCardIcon,
  FacebookLogoIcon,
  HandCoinsIcon,
  InstagramLogoIcon,
  LinkedinLogoIcon,
  MagnifyingGlassIcon,
  MapPinIcon,
  QuestionIcon,
  ReceiptIcon,
  ShieldCheckIcon,
  YoutubeLogoIcon,
} from '@phosphor-icons/react'
import { BankScope } from '@/bank/BankScope'
import { banks } from '@/data/app-banco'
import { portadasEs } from '@/i18n/portadas-es'
import { cn } from '@/system/lib/utils'

export const siteWidth = 1440
const container = 'mx-auto w-[1200px]'

// The fictional Banco Cardinal home (docs/portadas-assets.md §6): a traditional bank's
// front page, lots of menu and a banner with people, so it never reads as the Figma
// component. Cardinal's tokens from src/bank/bank.css (Source Serif 4 titles, IBM Plex Sans
// text, primary #B33F76, radius 4, white page) and the app's photo. Spanish only. Nothing
// links anywhere: it is drawn, not used.
export function CardinalSite() {
  const site = portadasEs.site
  return (
    <BankScope bank="cardinal">
      <div className="flex flex-col bg-white text-bank-body text-gray-9" style={{ width: siteWidth }}>
        <SegmentBar />
        <Header />
        <Hero />

        <section className={cn(container, 'py-16')}>
          <h2 className="font-bank-title text-[28px] leading-9 font-semibold text-brand-9">{site.quick.title}</h2>
          <div className="mt-8 grid grid-cols-6 gap-4">
            {(
              [
                ['account', BankIcon],
                ['loan', HandCoinsIcon],
                ['cards', CreditCardIcon],
                ['leasing', CarIcon],
                ['suppliers', ReceiptIcon],
                ['branches', MapPinIcon],
              ] as const
            ).map(([key, Icon]) => (
              <div
                key={key}
                className="flex h-36 flex-col items-center justify-center gap-3 rounded-card border border-gray-3 px-3 text-center"
              >
                <span className="grid size-12 place-items-center rounded-full bg-brand-1 text-primary">
                  <Icon size={24} />
                </span>
                <span className="text-bank-label text-gray-9">{site.quick.items[key]}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-brand-0 py-16">
          <div className={container}>
            <h2 className="font-bank-title text-[28px] leading-9 font-semibold text-brand-9">{site.featured.title}</h2>
            <div className="mt-8 grid grid-cols-3 gap-6">
              {Object.entries(site.featured.items).map(([key, item]) => (
                <article key={key} className="flex flex-col gap-3 rounded-card border border-gray-3 bg-white p-6">
                  <h3 className="font-bank-title text-[22px] leading-7 font-semibold text-gray-9">{item.name}</h3>
                  <p className="text-bank-body text-gray-7">{item.text}</p>
                  <span className="mt-2 inline-flex items-center gap-1 text-bank-label text-link">
                    {site.featured.more}
                    <ArrowRightIcon size={16} />
                  </span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-subtle-border bg-subtle-bg">
          <div className={cn(container, 'flex h-16 items-center gap-3 text-subtle-text')}>
            <ShieldCheckIcon size={24} className="shrink-0" />
            <p className="text-bank-body font-semibold">{site.security}</p>
          </div>
        </section>

        <Footer />
      </div>
    </BankScope>
  )
}

function SegmentBar() {
  const site = portadasEs.site
  return (
    <div className="bg-brand-9 text-white">
      <div className={cn(container, 'flex h-9 items-center gap-6 text-bank-small')}>
        {site.segments.map((segment) => (
          <span
            key={segment}
            className={cn(
              'flex h-full items-center border-b-2',
              segment === site.activeSegment ? 'border-white font-semibold' : 'border-transparent text-white/75',
            )}
          >
            {segment}
          </span>
        ))}
        <span className="ml-auto flex items-center gap-1.5">
          <MapPinIcon size={16} />
          {site.branches}
        </span>
        <span className="flex items-center gap-1.5">
          <QuestionIcon size={16} />
          {site.help}
        </span>
      </div>
    </div>
  )
}

export function CardinalLogo() {
  return (
    <span className="flex items-center gap-2.5">
      <span className="grid size-9 place-items-center rounded-full bg-primary font-bank-title text-[22px] leading-none font-semibold text-on-primary">
        {banks.cardinal.name.split(' ').at(-1)?.charAt(0)}
      </span>
      <span className="font-bank-title text-[22px] leading-7 font-semibold whitespace-nowrap text-brand-9">
        {banks.cardinal.name}
      </span>
    </span>
  )
}

function Header() {
  const site = portadasEs.site
  return (
    <header className="border-b border-gray-3 bg-white">
      <div className={cn(container, 'flex h-20 items-center gap-8')}>
        <CardinalLogo />
        <nav className="flex gap-6 text-bank-body whitespace-nowrap text-gray-9">
          {site.menu.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-control border border-gray-4 text-gray-7" aria-label={site.search}>
            <MagnifyingGlassIcon size={20} />
          </span>
          <span className="flex h-10 items-center rounded-button border border-primary px-4 text-bank-button whitespace-nowrap text-primary">
            {site.becomeClient}
          </span>
          <span className="flex h-10 items-center rounded-button bg-primary px-4 text-bank-button whitespace-nowrap text-on-primary">
            {site.onlineBanking}
          </span>
        </div>
      </div>
    </header>
  )
}

function Hero() {
  const hero = portadasEs.site.hero
  return (
    <section className="relative h-[480px] overflow-hidden bg-brand-1">
      <div className="absolute inset-y-0 right-0 w-[60%] bg-(image:--bank-photo) bg-cover bg-(position:--bank-photo-position)" />
      <div className={cn(container, 'relative flex h-full flex-col justify-center')}>
        <div className="flex w-[520px] flex-col gap-4">
          <h1 className="font-bank-title text-[48px] leading-[56px] font-semibold text-brand-9">{hero.title}</h1>
          <p className="text-[20px] leading-7 text-gray-8">{hero.text}</p>
          <div className="mt-4 flex items-center gap-6">
            <span className="flex h-10 items-center rounded-button bg-primary px-5 text-bank-button text-on-primary">
              {hero.cta}
            </span>
            <span className="text-bank-button text-link underline underline-offset-4">{hero.link}</span>
          </div>
        </div>
        <div className="absolute bottom-8 flex gap-4 text-bank-small">
          {hero.slides.map((slide, i) => (
            <span
              key={slide}
              className={cn('flex flex-col gap-1.5', i === 0 ? 'font-semibold text-brand-9' : 'text-gray-7')}
            >
              {slide}
              <span className={cn('h-0.5 w-10', i === 0 ? 'bg-primary' : 'bg-gray-4')} />
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

function Footer() {
  const footer = portadasEs.site.footer
  return (
    <footer className="bg-brand-9 text-white">
      <div className={cn(container, 'grid grid-cols-5 gap-8 pt-14 pb-10')}>
        {footer.columns.map((column) => (
          <div key={column.title} className="flex flex-col gap-3">
            <h3 className="text-bank-label">{column.title}</h3>
            {column.links.map((link) => (
              <span key={link} className="text-bank-small text-white/75">
                {link}
              </span>
            ))}
          </div>
        ))}
      </div>
      <div className={cn(container, 'flex h-16 items-center gap-4 border-t border-white/20 text-bank-small')}>
        <span className="text-white/75">{footer.rights}</span>
        <span className="ml-auto text-white/75">{footer.social}</span>
        {[FacebookLogoIcon, InstagramLogoIcon, LinkedinLogoIcon, YoutubeLogoIcon].map((Icon, i) => (
          <Icon key={i} size={20} />
        ))}
      </div>
    </footer>
  )
}

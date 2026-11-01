import { t } from '@/i18n'
import { pieces } from './pieces'

type IndexProps = {
  missing?: string
}

export function Index({ missing }: IndexProps) {
  return (
    <main className="mx-auto flex max-w-[800px] flex-col gap-6 p-8">
      <h1 className="text-heading-lg text-gray-9">{t.stage.title}</h1>
      <a className="text-body text-royal-5 hover:text-royal-6" href="/portadas">
        {t.stage.covers}
      </a>
      {missing && (
        <p className="text-body text-red-7">
          {t.stage.notFound}: {missing}
        </p>
      )}
      <ul className="flex flex-col divide-y divide-gray-3 border-y border-gray-3">
        {pieces.map((piece) => (
          <li key={piece.id} className="flex h-11 items-center gap-4 text-body">
            <span className="text-gray-9">{piece.id}</span>
            <a className="ml-auto text-royal-5 hover:text-royal-6" href={`/${piece.id}`}>
              es
            </a>
            <a className="text-royal-5 hover:text-royal-6" href={`/${piece.id}?lang=en`}>
              en
            </a>
          </li>
        ))}
      </ul>
    </main>
  )
}

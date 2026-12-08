import { FALLBACK_POSTER, TMDB_IMAGE_BASE } from '../data/titles'
import type { Title } from '../types/title'

type TitleCardProps = {
    item: Title
    onSelect: (item: Title) => void
}

export function TitleCard({ item, onSelect }: TitleCardProps) {
    return (
        <article className="group min-w-0">
            <button
                type="button"
                className="relative block aspect-[2/3] w-full overflow-hidden rounded-sm bg-neutral-900 text-left"
                onClick={() => onSelect(item)}
                aria-label={`Смотреть: ${item.name}`}
            >
                <img
                    className="h-full w-full object-cover transition duration-500 ease-out group-hover:scale-105 group-hover:opacity-80"
                    src={`${TMDB_IMAGE_BASE}/${item.poster}`}
                    alt={item.name}
                    loading="lazy"
                    onError={(e) => {
                        e.currentTarget.onerror = null
                        e.currentTarget.src = FALLBACK_POSTER
                    }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent opacity-0 transition group-hover:opacity-100" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 transition duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
          <span className="grid h-12 w-12 place-items-center rounded-full bg-white/95 text-black backdrop-blur">
            <svg className="ml-0.5 h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
                </div>
            </button>

            <div className="pt-4">
                <h3 className="truncate text-sm font-medium tracking-tight text-stone-100 transition group-hover:text-amber-300">
                    {item.name}
                </h3>
                <div className="mt-1.5 flex items-center justify-between gap-2 text-[11px] text-neutral-500">
          <span className="truncate">
            {item.year} <span className="px-1 text-neutral-700">·</span> {item.genre}
          </span>
                    <span className="inline-flex shrink-0 items-center gap-1.5 text-stone-300">
                        <svg className="h-3 w-3 fill-amber-400" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="m12 2 2.4 7.2H22l-6.1 4.5 2.3 7.3-6.2-4.5-6.2 4.5 2.3-7.3L2 9.2h7.6L12 2Z" />
                        </svg>
                        {item.rating}
                    </span>
                </div>
            </div>
        </article>
    )
}

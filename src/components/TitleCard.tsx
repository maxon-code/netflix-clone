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
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none"><g transform="translate(-0.45 0)"><path d="M6.16 3.88C6.51 3.77 7.11 3.91 7.79 4.26C8.15 4.45 18.2 10.35 18.51 10.56C19.08 10.94 19.42 11.29 19.57 11.65C19.65 11.84 19.65 12.16 19.57 12.35C19.42 12.71 19.08 13.07 18.51 13.44C18.2 13.65 8.16 19.55 7.79 19.74C6.21 20.56 5.42 20.16 5.28 18.46C5.24 18.05 5.24 5.95 5.28 5.54C5.36 4.57 5.64 4.05 6.16 3.88Z" fill="#000000"/></g></svg>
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
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none"><g transform="translate(0 0.48)"><path d="M12 3L14.59 9.04L21.13 9.63L16.18 13.96L17.64 20.37L12 17L6.36 20.37L7.82 13.96L2.87 9.63L9.41 9.04L12 3Z" fill="#ffb900"/></g></svg>
                        {item.rating}
                    </span>
                </div>
            </div>
        </article>
    )
}

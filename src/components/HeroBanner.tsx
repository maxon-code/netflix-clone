import { useState } from 'react'
import { FALLBACK_POSTER, TMDB_IMAGE_BASE } from '../data/titles'
import type { Title } from '../types/title'

type HeroBannerProps = {
    featured: Title[]
    onSelect: (title: Title) => void
}

export function HeroBanner({ featured, onSelect }: HeroBannerProps) {
    const [bannerIndex, setBannerIndex] = useState(0)
    const current = featured[bannerIndex] ?? featured[0]

    if (!current) return null

    return (
        <section
            id="top"
            className="relative isolate flex min-h-[440px] items-center overflow-hidden border-b border-white/10 py-16 sm:min-h-[520px]"
        >
            <img
                key={current.id}
                src={`${TMDB_IMAGE_BASE}/${current.poster}`}
                alt=""
                className="absolute inset-y-0 right-0 h-full w-[52%] object-contain object-right opacity-70 sm:w-[42%]"
                onError={(event) => {
                    event.currentTarget.onerror = null
                    event.currentTarget.src = FALLBACK_POSTER
                }}
            />
            <div aria-hidden="true" className="absolute inset-0 -z-0 bg-gradient-to-r from-[#10100f] via-[#10100f]/85 to-transparent" />

            <div className="relative z-10 max-w-2xl">
                <h1 className="max-w-xl text-4xl font-semibold leading-[1.05] tracking-[-0.03em] text-stone-100 sm:text-6xl">
                    {current.name}
                </h1>
                <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-stone-300">
                    <span>{current.year}</span>
                    <span aria-hidden="true" className="text-stone-600">·</span>
                    <span>{current.genre}</span>
                    <span aria-hidden="true" className="text-stone-600">·</span>
                    <span className="inline-flex items-center gap-1.5 text-amber-300">
                        <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="m12 2 2.4 7.2H22l-6.1 4.5 2.3 7.3-6.2-4.5-6.2 4.5 2.3-7.3L2 9.2h7.6L12 2Z" />
                        </svg>
                        {current.rating}
                    </span>
                </div>
                <p className="mt-5 max-w-lg text-sm leading-6 text-stone-300 sm:text-base">
                    {current.description}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-5">
                    <button
                        type="button"
                        className="inline-flex min-h-11 items-center gap-3 rounded-sm bg-stone-100 px-5 text-sm font-medium text-[#17130d] transition hover:bg-amber-300"
                        onClick={() => onSelect(current)}
                    >
                        <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M8 5v14l11-7z" />
                        </svg>
                        Смотреть
                    </button>

                    {featured.length > 1 && (
                        <div className="flex items-center gap-2" role="group" aria-label="Выбрать фильм">
                            {featured.map((item, index) => (
                                <button
                                    key={item.id}
                                    type="button"
                                    onClick={() => setBannerIndex(index)}
                                    aria-label={`Показать ${item.name}`}
                                    aria-pressed={index === bannerIndex}
                                    className={`min-h-11 min-w-11 rounded-full p-3 transition ${
                                        index === bannerIndex ? 'text-amber-300' : 'text-stone-500 hover:text-stone-100'
                                    }`}
                                >
                                    <span className={`block h-1 rounded-full ${index === bannerIndex ? 'w-6 bg-amber-400' : 'w-3 bg-current'}`} />
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </section>
    )
}

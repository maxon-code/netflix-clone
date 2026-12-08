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
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none"><g transform="translate(0 0.48)"><path d="M12 3L14.59 9.04L21.13 9.63L16.18 13.96L17.64 20.37L12 17L6.36 20.37L7.82 13.96L2.87 9.63L9.41 9.04L12 3Z" fill="#ffb900"/></g></svg>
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
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none"><g transform="translate(-0.45 0)"><path d="M6.16 3.88C6.51 3.77 7.11 3.91 7.79 4.26C8.15 4.45 18.2 10.35 18.51 10.56C19.08 10.94 19.42 11.29 19.57 11.65C19.65 11.84 19.65 12.16 19.57 12.35C19.42 12.71 19.08 13.07 18.51 13.44C18.2 13.65 8.16 19.55 7.79 19.74C6.21 20.56 5.42 20.16 5.28 18.46C5.24 18.05 5.24 5.95 5.28 5.54C5.36 4.57 5.64 4.05 6.16 3.88Z" fill="#000000"/></g></svg>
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

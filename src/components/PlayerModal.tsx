import { useEffect } from 'react'
import type { Title } from '../types/title'

type PlayerModalProps = {
    title: Title | null
    onClose: () => void
}

export function PlayerModal({ title, onClose }: PlayerModalProps) {
    useEffect(() => {
        if (!title) return

        const previousOverflow = document.body.style.overflow
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') onClose()
        }

        document.body.style.overflow = 'hidden'
        window.addEventListener('keydown', handleKeyDown)

        return () => {
            document.body.style.overflow = previousOverflow
            window.removeEventListener('keydown', handleKeyDown)
        }
    }, [title, onClose])

    if (!title) return null

    return (
        <div
            className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-black/85 p-4"
            role="presentation"
            onClick={onClose}
        >
            <section
                className="relative my-auto w-full max-w-5xl overflow-hidden border border-white/10 bg-[#171614]"
                role="dialog"
                aria-modal="true"
                aria-label={`Просмотр: ${title.name}`}
                onClick={(event) => event.stopPropagation()}
            >
                <div className="flex min-h-14 items-center justify-between border-b border-white/10 px-5 py-2">
                    <p className="truncate pr-4 text-sm font-medium text-stone-100">{title.name}</p>
                    <button
                        type="button"
                        className="grid min-h-11 min-w-11 shrink-0 place-items-center text-2xl leading-none text-stone-300 transition hover:text-amber-300"
                        onClick={onClose}
                        aria-label="Закрыть просмотр"
                    >
                        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
                            <path d="m6 6 12 12M18 6 6 18" />
                        </svg>
                    </button>
                </div>

                <div className="aspect-video bg-black">
                    <iframe
                        className="h-full w-full border-0"
                        src={`https://vidsrc.to/embed/${title.kind}/${title.id}`}
                        title={`Видео: ${title.name}`}
                        allow="autoplay; fullscreen; picture-in-picture"
                        allowFullScreen
                    />
                </div>


                <div className="grid gap-5 p-5 md:grid-cols-[1fr_auto] md:items-start">
                    <div>
                        <p className="text-[11px] uppercase tracking-[0.15em] text-amber-300">
                            {title.kind === 'movie' ? 'Фильм' : 'Сериал'}
                        </p>
                        <h2 className="mt-2 text-xl font-semibold tracking-[-0.02em] text-stone-100">{title.name}</h2>
                        <p className="mt-2 inline-flex items-center gap-2 text-sm text-stone-400">
                            {title.year}<span aria-hidden="true">·</span>{title.genre}<span aria-hidden="true">·</span>
                            <svg className="h-3.5 w-3.5 fill-amber-400" viewBox="0 0 24 24" aria-hidden="true">
                                <path d="m12 2 2.4 7.2H22l-6.1 4.5 2.3 7.3-6.2-4.5-6.2 4.5 2.3-7.3L2 9.2h7.6L12 2Z" />
                            </svg>
                            {title.rating}
                        </p>
                    </div>
                    <p className="max-w-md text-sm leading-6 text-stone-300 md:text-right">{title.description}</p>
                </div>
            </section>
        </div>
    )
}

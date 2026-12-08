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
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M5.79 5.02C5.98 4.99 6.24 5.02 6.41 5.09C6.55 5.15 6.76 5.35 9.16 7.75C10.59 9.18 11.79 10.36 11.82 10.38C11.86 10.39 11.94 10.41 12 10.41C12.06 10.41 12.14 10.39 12.18 10.38C12.21 10.36 13.41 9.18 14.84 7.75C17.31 5.29 17.45 5.16 17.6 5.09C17.74 5.03 17.79 5.02 18 5.02C18.21 5.01 18.26 5.02 18.41 5.09C18.64 5.2 18.78 5.34 18.89 5.57C18.98 5.74 18.98 5.77 18.98 6C18.98 6.21 18.98 6.26 18.91 6.4C18.84 6.55 18.71 6.69 16.25 9.16C14.82 10.59 13.64 11.79 13.63 11.82C13.59 11.9 13.59 12.1 13.63 12.18C13.64 12.21 14.82 13.41 16.25 14.84C18.71 17.31 18.84 17.45 18.91 17.6C18.98 17.74 18.98 17.79 18.98 18C18.98 18.21 18.98 18.26 18.91 18.41C18.8 18.64 18.66 18.78 18.43 18.89C18.26 18.98 18.23 18.98 18 18.98C17.79 18.98 17.74 18.98 17.6 18.91C17.45 18.84 17.31 18.71 14.84 16.25C13.41 14.82 12.21 13.64 12.18 13.63C12.14 13.61 12.06 13.59 12 13.59C11.94 13.59 11.86 13.61 11.82 13.63C11.79 13.64 10.59 14.82 9.16 16.25C6.69 18.71 6.55 18.84 6.4 18.91C6.26 18.98 6.21 18.98 6 18.98C5.77 18.98 5.74 18.98 5.57 18.89C5.34 18.78 5.2 18.64 5.09 18.41C5.02 18.26 5.01 18.21 5.02 18C5.02 17.79 5.03 17.74 5.09 17.6C5.16 17.45 5.29 17.31 7.75 14.84C9.18 13.41 10.36 12.21 10.38 12.18C10.41 12.1 10.41 11.9 10.38 11.82C10.36 11.79 9.18 10.59 7.75 9.16C5.29 6.69 5.16 6.55 5.09 6.4C5.03 6.26 5.02 6.21 5.02 6C5.01 5.79 5.02 5.75 5.09 5.59C5.14 5.5 5.22 5.38 5.27 5.32C5.39 5.19 5.63 5.05 5.79 5.02Z" fill="#FAF9F6"/></svg>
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
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none"><g transform="translate(0 0.48)"><path d="M12 3L14.59 9.04L21.13 9.63L16.18 13.96L17.64 20.37L12 17L6.36 20.37L7.82 13.96L2.87 9.63L9.41 9.04L12 3Z" fill="#ffb900"/></g></svg>
                            {title.rating}
                        </p>
                    </div>
                    <p className="max-w-md text-sm leading-6 text-stone-300 md:text-right">{title.description}</p>
                </div>
            </section>
        </div>
    )
}

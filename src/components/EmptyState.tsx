type EmptyStateProps = {
    onReset: () => void
}

export function EmptyState({ onReset }: EmptyStateProps) {
    return (
        <div className="flex flex-col items-center justify-center py-24 text-center">
            <svg className="mb-5 h-8 w-8 text-stone-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                <circle cx="10.8" cy="10.8" r="6.8" />
                <path d="m16 16 4.5 4.5M8 10.8h5.5" />
            </svg>
            <p className="text-base font-medium text-stone-200">По этим условиям фильмов нет</p>
            <p className="mt-2 text-sm text-stone-400">Проверь название или сбрось фильтры.</p>
            <button
                type="button"
                onClick={onReset}
                className="mt-5 min-h-11 rounded-full border border-white/15 px-5 text-sm text-stone-200 transition hover:border-amber-400/60 hover:text-amber-200"
            >
                Сбросить фильтры
            </button>
        </div>
    )
}

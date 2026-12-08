type EmptyStateProps = {
    onReset: () => void
}

export function EmptyState({ onReset }: EmptyStateProps) {
    return (
        <div className="flex flex-col items-center justify-center py-24 text-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none"><circle cx="10.5" cy="10.5" r="7" fill="none" stroke="#79716b" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10"/><g opacity="0.4"><path d="M15.6 15.6L20.5 20.5M7.75 10.5H13.25" fill="none" stroke="#79716b" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10"/></g></svg>
            <p className="text-base font-medium text-stone-200">По этому запросу ничего не найдено.</p>
            <p className="mt-2 text-sm text-stone-400">Проверь название фильма.</p>
            <button
                type="button"
                onClick={onReset}
                className="mt-5 min-h-11 rounded-full border border-white/15 px-5 text-sm text-stone-200 transition hover:border-amber-400/60 hover:text-amber-200"
            >
                Сбросить поиск
            </button>
        </div>
    )
}

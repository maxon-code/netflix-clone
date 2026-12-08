import { Link } from 'react-router-dom'
import type { MediaKindFilter } from '../types/title'

type HeaderProps = {
    activeKind?: MediaKindFilter
    onKindChange?: (kind: MediaKindFilter) => void
    query?: string
    onQueryChange?: (query: string) => void
    showSearch?: boolean
    className?: string
}

const NAV_ITEMS: { label: string; kind: MediaKindFilter; to: string }[] = [
    { label: 'Главная', kind: 'all', to: '/' },
    { label: 'Фильмы', kind: 'movie', to: '/?kind=movie#catalog' },
    { label: 'Сериалы', kind: 'tv', to: '/?kind=tv#catalog' },
]

export function Header({
    activeKind,
    onKindChange,
    query = '',
    onQueryChange,
    showSearch = true,
    className = '',
}: HeaderProps) {
    const handleLogoClick = () => {
        onKindChange?.('all')
        onQueryChange?.('')
    }

    return (
        <header className={`sticky top-0 z-40 flex min-h-16 flex-wrap items-center justify-between gap-x-6 border-b border-white/10 bg-[#10100f] py-2 md:flex-nowrap ${className}`}>
            <Link
                className="group text-xl font-semibold tracking-[-0.04em] text-stone-100 no-underline transition hover:text-amber-300"
                to="/"
                aria-label="dubas — главная"
                onClick={handleLogoClick}
            >
                dubas<span className="text-amber-400 group-hover:text-stone-100">.</span>
            </Link>

            <nav className="order-3 flex w-full items-center gap-6 overflow-x-auto text-sm md:order-none md:w-auto md:gap-8" aria-label="Основная навигация">
                {NAV_ITEMS.map(({ label, kind, to }) => {
                    const isActive = activeKind === kind
                    return (
                        <Link
                            key={kind}
                            to={to}
                            onClick={() => onKindChange?.(kind)}
                            className={`relative py-2 no-underline transition ${
                                isActive ? 'text-stone-100' : 'text-stone-400 hover:text-stone-100'
                            }`}
                        >
                            {label}
                            {isActive && <span className="absolute bottom-1 left-0 h-px w-full bg-amber-400" />}
                        </Link>
                    )
                })}
            </nav>

            {showSearch && (
                <label className="ml-auto flex w-32 items-center gap-2 pb-1.5 text-stone-500 transition focus-within:border-amber-400/60 sm:w-44">
                    <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                        <circle cx="11" cy="11" r="7" />
                        <path d="m20 20-3.5-3.5" />
                    </svg>
                    <input
                        className="w-full bg-transparent text-xs text-stone-100 outline-none placeholder:text-stone-500"
                        value={query}
                        onChange={(event) => onQueryChange?.(event.target.value)}
                        placeholder="Поиск по каталогу"
                        aria-label="Поиск по каталогу"
                    />
                    {query && (
                        <button
                            type="button"
                            onClick={() => onQueryChange?.('')}
                            className="min-h-8 min-w-8 text-base text-stone-400 hover:text-white"
                            aria-label="Очистить поиск"
                        >
                            ×
                        </button>
                    )}
                </label>
            )}
        </header>
    )
}

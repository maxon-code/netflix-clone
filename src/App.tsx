import { useEffect, useState } from 'react'
import { Link, Navigate, Route, Routes, useSearchParams } from 'react-router-dom'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { EmptyState } from './components/EmptyState'
import { Header } from './components/Header'
import { HeroBanner } from './components/HeroBanner'
import { PlayerModal } from './components/PlayerModal'
import { TitleCard } from './components/TitleCard'
import { TITLES } from './data/titles'
import { useCatalogFilter } from './hooks/useCatalogFilter'
import type { MediaKindFilter, Title } from './types/title'

const FEATURED_TITLES = TITLES.slice(0, 3)

const SECTION_TITLES: Record<MediaKindFilter, string> = {
    all: 'Весь каталог',
    movie: 'Фильмы',
    tv: 'Сериалы',
}

function HomePage() {
    const [searchParams] = useSearchParams()
    const routeKind = searchParams.get('kind')
    const [query, setQuery] = useState('')
    const [kind, setKind] = useState<MediaKindFilter>(
        routeKind === 'movie' || routeKind === 'tv' ? routeKind : 'all',
    )
    const [selected, setSelected] = useState<Title | null>(null)

    useEffect(() => {
        setKind(routeKind === 'movie' || routeKind === 'tv' ? routeKind : 'all')
    }, [routeKind])

    const filtered = useCatalogFilter({ titles: TITLES, kind, query })

    const resetFilters = () => {
        setQuery('')
        setKind('all')
    }

    return (
        <div className="min-h-screen bg-[#10100f] text-stone-100 antialiased selection:bg-amber-400/30 selection:text-amber-50">
            <main className="mx-auto min-h-screen max-w-7xl px-5 sm:px-8 lg:px-10">
                <Header activeKind={kind} onKindChange={setKind} query={query} onQueryChange={setQuery} />

                {kind === 'all' && !query && (
                    <HeroBanner featured={FEATURED_TITLES} onSelect={setSelected} />
                )}

                <section className="py-12 sm:py-16" id="catalog">
                    <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
                        <h2 className="text-3xl font-semibold tracking-[-0.02em] text-stone-100">
                            {SECTION_TITLES[kind]}
                        </h2>
                    </div>

                    {filtered.length > 0 ? (
                        <div className="grid grid-cols-2 gap-x-5 gap-y-9 sm:grid-cols-3 lg:grid-cols-4">
                            {filtered.map((item) => (
                                <TitleCard key={item.id} item={item} onSelect={setSelected} />
                            ))}
                        </div>
                    ) : (
                        <EmptyState onReset={resetFilters} />
                    )}
                </section>

                <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 py-7 text-xs text-stone-400">
                    <Link
                        className="font-semibold tracking-[-0.04em] text-stone-100 no-underline"
                        to="/"
                        onClick={resetFilters}
                    >
                        dubas<span className="text-amber-400">.</span>
                    </Link>
                    <nav className="flex items-center gap-6" aria-label="Информация">
                        <Link to="/about" className="no-underline transition hover:text-amber-300">О проекте</Link>
                        <Link to="/contact" className="no-underline transition hover:text-amber-300">Контакты</Link>
                    </nav>
                    <span>© 2026 dubas</span>
                </footer>
            </main>

            <PlayerModal title={selected} onClose={() => setSelected(null)} />
        </div>
    )
}

export default function App() {
    return (
        <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    )
}

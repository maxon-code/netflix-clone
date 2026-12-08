import { Link } from 'react-router-dom'
import { Header } from './Header'

export function About() {
    return (
        <div className="info-page min-h-screen text-stone-100">
            <main className="mx-auto flex min-h-screen max-w-7xl flex-col px-5 sm:px-8 lg:px-10">
                <Header showSearch={false} className="bg-transparent"></Header>
                <section className="info-page__content flex flex-1 items-center border-b border-white/10 py-16">
                    <div className="info-card max-w-2xl rounded-3xl border border-white/10 p-8 shadow-2xl shadow-black/30 sm:p-12">
                        <span className="mb-5 inline-flex rounded-full border border-amber-300/25 bg-amber-300/10 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-amber-200">О проекте</span>
                        <h1 className="text-4xl font-semibold tracking-[-0.03em] sm:text-6xl">О каталоге</h1>
                        <p className="mt-6 max-w-xl text-base leading-7 text-stone-300">
                            Ищи фильм по названию или выбери жанр. Открой карточку, чтобы перейти к видео.
                        </p>
                        <Link
                            to="/"
                            className="mt-8 inline-flex min-h-11 items-center border-b border-amber-400 text-sm text-amber-200 no-underline transition hover:text-white"
                        >
                            Перейти к каталогу
                        </Link>
                    </div>
                </section>
                <footer className="flex flex-wrap items-center justify-between gap-4 py-7 text-xs text-stone-400">
                    <Link to="/" className="font-semibold tracking-[-0.04em] text-stone-100 no-underline">dubas<span className="text-amber-400">.</span></Link>
                    <nav className="flex gap-6" aria-label="Информация">
                        <Link to="/about" className="no-underline hover:text-amber-200">О каталоге</Link>
                        <Link to="/contact" className="no-underline hover:text-amber-200">Контакты</Link>
                    </nav>
                    <span>© 2026 dubas</span>
                </footer>
            </main>
        </div>
    )
}

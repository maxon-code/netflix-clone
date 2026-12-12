import { Link } from 'react-router-dom'
import { Header } from './Header'
import { ScrambleText } from './ScrambleText'

const CONTACT_PHRASES = ['HAVE AN IDEA?', 'NOTICED A MISTAKE?', 'CONTACT ME']

export function Contact() {
    return (
        <div className="info-page min-h-screen text-stone-100">
            <main className="mx-auto flex min-h-screen max-w-7xl flex-col px-5 sm:px-8 lg:px-10">
                <Header showSearch={false} className="bg-transparent"></Header>
                <section className="info-page__content grid flex-1 items-center gap-10 border-b border-white/10 py-12 md:grid-cols-[1fr_0.72fr] md:gap-16 md:py-16">
                    <div className="info-card max-w-2xl rounded-3xl border border-white/10 p-7 shadow-2xl shadow-black/30 sm:p-10 lg:p-12">
                        <h1 className="text-4xl font-semibold tracking-[-0.03em] sm:text-6xl">Will be in touch</h1>
                        <p className="mt-5 max-w-xl text-base leading-7 text-stone-300 sm:text-lg">

                        </p>
                        <p className="mt-8 min-h-8 text-sm font-semibold tracking-[0.08em] sm:text-base">
                            <ScrambleText phrases={CONTACT_PHRASES} />
                        </p>
                        <Link
                            to="/"
                            className="mt-8 inline-flex min-h-11 items-center rounded-full bg-amber-300 px-5 text-sm font-semibold text-[#17130d] no-underline transition-colors hover:bg-amber-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-200"
                        >
                            Return to catalog
                        </Link>
                    </div>
                </section>
                <footer className="flex flex-wrap items-center justify-between gap-4 py-7 text-xs text-stone-400">
                    <Link to="/" className="font-semibold tracking-[-0.04em] text-stone-100 no-underline">dubas<span className="text-amber-400">.</span></Link>
                    <nav className="flex gap-6" aria-label="Информация">
                        <Link to="/about" className="no-underline hover:text-amber-200">About</Link>
                        <Link to="/contact" className="no-underline hover:text-amber-200">Contacts</Link>
                    </nav>
                    <span>© 2026 dubas</span>
                </footer>
            </main>
        </div>
    )
}

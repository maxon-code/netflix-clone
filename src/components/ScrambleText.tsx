import { useEffect, useRef, useState } from 'react'

type ScrambleTextProps = {
    phrases: string[]
}

type CharacterCell = {
    target: string
    value: string
    settlesAt: number
    nextFlickerAt: number
    settled: boolean
}

const GLYPHS = 'АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+=/<>'.split('')
const HOLD_SECONDS = 2.6
const FLICKER_SECONDS = 0.055

const randomGlyph = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)]

export function ScrambleText({ phrases }: ScrambleTextProps) {
    const [text, setText] = useState(phrases[0] ?? '')
    const [accessibleText, setAccessibleText] = useState(phrases[0] ?? '')
    const replayRef = useRef<() => void>(() => {})

    useEffect(() => {
        if (phrases.length === 0) return

        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
        if (reducedMotion.matches) {
            setText(phrases[0])
            setAccessibleText(phrases[0])
            return
        }

        let clock = 0
        let hold = HOLD_SECONDS
        let phraseIndex = 0
        let running = false
        let frameId = 0
        let lastFrameAt = performance.now()
        let cells: CharacterCell[] = []
        let previousText = ''

        const render = () => {
            const nextText = cells.map((cell) => cell.value).join('').trimEnd()
            if (nextText !== previousText) {
                previousText = nextText
                setText(nextText)
            }
        }

        const decode = (phrase: string) => {
            const count = Math.max(phrase.length, cells.length)
            cells = Array.from({ length: count }, (_, index) => {
                const target = phrase[index] ?? ''
                return {
                    target,
                    value: target === ' ' || target === '' ? target : randomGlyph(),
                    settlesAt: clock + 0.18 + index * 0.035 + Math.random() * 0.28,
                    nextFlickerAt: clock,
                    settled: false,
                }
            })
            setAccessibleText(phrase)
            running = true
            render()
        }

        replayRef.current = () => {
            if (!running) decode(phrases[phraseIndex])
        }

        const tick = (now: number) => {
            const delta = Math.min((now - lastFrameAt) / 1000, 0.05)
            lastFrameAt = now

            if (!document.hidden) {
                clock += delta
                if (!running && (hold -= delta) <= 0) {
                    phraseIndex = (phraseIndex + 1) % phrases.length
                    decode(phrases[phraseIndex])
                }

                if (running) {
                    let unsettled = false
                    for (const cell of cells) {
                        if (cell.settled) continue
                        if (clock >= cell.settlesAt) {
                            cell.value = cell.target
                            cell.settled = true
                        } else {
                            unsettled = true
                            if (cell.target === ' ') {
                                cell.value = ' '
                            } else if (clock >= cell.nextFlickerAt) {
                                cell.value = randomGlyph()
                                cell.nextFlickerAt = clock + FLICKER_SECONDS
                            }
                        }
                    }
                    render()

                    if (!unsettled) {
                        cells = cells.filter((cell) => cell.target !== '')
                        running = false
                        hold = HOLD_SECONDS
                    }
                }
            }

            frameId = window.requestAnimationFrame(tick)
        }

        decode(phrases[0])
        frameId = window.requestAnimationFrame(tick)

        return () => {
            window.cancelAnimationFrame(frameId)
            replayRef.current = () => {}
        }
    }, [phrases])

    return (
        <span
            className="scramble-text inline-block min-h-[1.35em] max-w-full text-amber-200"
            role="status"
            aria-live="polite"
            aria-atomic="true"
            aria-label={accessibleText}
            onPointerEnter={() => replayRef.current()}
        >
            <span aria-hidden="true">{text}</span>
        </span>
    )
}

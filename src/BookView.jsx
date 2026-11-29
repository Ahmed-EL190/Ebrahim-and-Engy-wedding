import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { ChevronLeft, ChevronRight, Pointer, RotateCcw, ArrowRight } from 'lucide-react'
import Background from './components/Background'
import Book from './components/Book'
import Cover from './components/Cover'
import useBookSize from './hooks/useBookSize'
import { CouplePage, InvitationPage, CountdownPage, LocationPage, BlessingPage, ClosingPage } from './pages/Pages'

export default function BookView({ onBack }) {
  const { mode, W, H } = useBookSize()
  const [index, setIndex] = useState(0) // number of leaves turned
  const [hover, setHover] = useState(false)
  const lock = useRef(false)

  // Dual (desktop) = two-page spreads. Single (phone) = one page at a time.
  const { leaves, base } = useMemo(() => {
    if (mode === 'dual') {
      return {
        leaves: [
          { front: <Cover />, back: <CouplePage /> },
          { front: <InvitationPage />, back: <CountdownPage /> },
          { front: <LocationPage />, back: <BlessingPage /> },
        ],
        base: <ClosingPage />,
      }
    }
    return {
      leaves: [<Cover />, <CouplePage />, <InvitationPage />, <CountdownPage />, <LocationPage />, <BlessingPage />].map((front) => ({ front })),
      base: <ClosingPage />,
    }
  }, [mode])

  const total = leaves.length
  const go = useCallback((dir) => {
    if (lock.current) return
    setIndex((i) => {
      const n = Math.min(total, Math.max(dir < 0 ? 1 : 0, i + dir))
      if (n !== i) { lock.current = true; setTimeout(() => (lock.current = false), 750) }
      return n
    })
  }, [total])

  // keep position sensible when switching layout (rotate phone / resize)
  useEffect(() => { setIndex((i) => (i > 0 ? 1 : 0)) }, [mode])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ') go(1)
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') go(-1)
      if (e.key === 'Enter' && index === 0) go(1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go, index])

  // swipe
  const touch = useRef(null)
  const onTouchStart = (e) => { touch.current = e.touches[0].clientX }
  const onTouchEnd = (e) => {
    if (touch.current == null || index === 0) return
    const dx = e.changedTouches[0].clientX - touch.current
    if (Math.abs(dx) > 45) go(dx < 0 ? 1 : -1)
    touch.current = null
  }

  const open = index > 0
  const pages = total // positions 1..total
  const atEnd = index >= total

  return (
    <main className="relative flex h-full w-full select-none flex-col items-center justify-center overflow-hidden"
      onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      <Background />
      <button onClick={onBack} className="absolute right-4 top-4 z-20 flex min-h-11 items-center gap-2 rounded-full border border-gold-400/60 bg-black/55 px-4 font-ar text-gold-200 transition hover:bg-black/60">
        العودة للدعوة <ArrowRight className="h-4 w-4" />
      </button>

      <div className="relative z-10 flex flex-col items-center">
        <div onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
          <Book leaves={leaves} base={base} index={index} onOpen={() => go(1)} mode={mode} W={W} H={H} hovering={hover} />
        </div>

        <div className="relative mt-10 flex h-24 w-full items-start justify-center">
          <AnimatePresence mode="wait">
            {!open ? (
              <m.button key="intro" onClick={() => go(1)}
                initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-col items-center text-center outline-none">
                <span className="gold-text font-script text-4xl sm:text-5xl leading-tight px-4">You're Invited</span>
                <span className="mt-1 flex items-center gap-2 font-serif text-base sm:text-lg tracking-wide text-ivory-100/90">
                  <Pointer className="tap h-5 w-5 text-gold-300" />
                  Click to Open Your Invitation
                </span>
              </m.button>
            ) : (
              <m.div key="nav" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                transition={{ duration: 0.5, delay: 1 }}
                className="flex items-center gap-5">
                <NavBtn onClick={() => go(-1)} label="Previous page"><ChevronLeft className="h-6 w-6" /></NavBtn>
                <span className="min-w-16 text-center font-serif text-lg tracking-widest text-gold-200">
                  ✦ {index} / {pages} ✦
                </span>
                {atEnd ? (
                  <NavBtn onClick={() => setIndex(0)} label="Close the book"><RotateCcw className="h-5 w-5" /></NavBtn>
                ) : (
                  <NavBtn onClick={() => go(1)} label="Next page"><ChevronRight className="h-6 w-6" /></NavBtn>
                )}
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </main>
  )
}

function NavBtn({ children, onClick, label }) {
  return (
    <button onClick={onClick} aria-label={label}
      className="flex h-12 w-12 items-center justify-center rounded-full border border-gold-400/70 bg-navy-900/80 text-gold-200 shadow-[0_0_20px_rgba(217,176,97,.25)] transition hover:scale-110 hover:bg-navy-800 active:scale-95">
      {children}
    </button>
  )
}


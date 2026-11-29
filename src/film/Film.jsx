import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { MapPin, BookOpen, RotateCcw, CalendarDays } from 'lucide-react'
import Curtain from './Curtain'
import HallScene from './HallScene'
import { Petals, Sparks } from '../components/Background'
import { Corners, Divider, Heart, RoseCluster } from '../components/Ornaments'
import Monogram from '../components/Monogram'
import useCountdown from '../hooks/useCountdown'
import { WEDDING, mapsUrl } from '../config'

// Scene ids
const INTRO = 0, REVEAL = 1, NAMES = 2, COUNTDOWN = 3, CARD = 4
// How long each scene holds before the film moves on by itself (ms).
// Tapping the screen during scenes 2–3 skips ahead.
const HOLD = { [REVEAL]: 3500, [NAMES]: 5600, [COUNTDOWN]: 6000 }
const SILK = [0.22, 1, 0.36, 1]

const stop = (e) => e.stopPropagation()

/* Thin gold ornament line with a heart in the middle */
function HeartRule({ delay }) {
  return (
    <div className="flex items-center justify-center gap-3" style={{ width: 'min(70vw, 320px)' }}>
      <m.span className="h-px flex-1 origin-right" style={{ background: 'linear-gradient(90deg, transparent, #d9b061)' }}
        initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.1, delay, ease: SILK }} />
      <m.span initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: delay + 0.4 }}>
        <Heart filled style={{ width: 14, height: 13 }} />
      </m.span>
      <m.span className="h-px flex-1 origin-left" style={{ background: 'linear-gradient(270deg, transparent, #d9b061)' }}
        initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.1, delay, ease: SILK }} />
    </div>
  )
}

// opacity + translate only: cheap on the GPU (no blur / filter animation)
const rise = (delay, d = 1.1) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: d, delay, ease: SILK },
})

function Intro({ onTap }) {
  return (
    <m.div className="absolute inset-0 z-40 flex flex-col items-center justify-center text-center"
      exit={{ opacity: 0, y: -16, transition: { duration: 0.6, ease: 'easeIn' } }}>
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 58% 46% at 50% 50%, rgba(14,2,5,.82) 0%, rgba(14,2,5,.7) 45%, transparent 78%)' }} />
      <div className="relative flex flex-col items-center px-6">
        <m.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.4, ease: SILK }}>
          <Monogram size={104} delay={0.15} />
        </m.div>
        <m.p {...rise(0.9)} className="mt-4 font-serif italic font-light text-gold-200" style={{ fontSize: 'clamp(19px, 3.2vw, 28px)', letterSpacing: '.05em' }}>
          A Special Evening Awaits
        </m.p>
        <div className="my-4"><HeartRule delay={1.3} /></div>
        <m.h1 {...rise(1.7, 1.3)} className="gold-text font-serif font-light"
          style={{ fontSize: 'clamp(30px, 6.2vw, 64px)', letterSpacing: '.28em', paddingLeft: '.28em', lineHeight: 1.1 }}>
          YOU ARE INVITED
        </m.h1>
        <m.button {...rise(2.5, 1)} onClick={onTap}
          className="btn-glow pointer-events-auto mt-9 rounded-full border border-gold-400/80 bg-black/40 px-9 py-3 font-serif text-gold-200 transition hover:bg-gold-400/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
          style={{ fontSize: 'clamp(14px, 1.6vw, 17px)', letterSpacing: '.38em', paddingLeft: 'calc(2.25rem + .38em)' }}>
          TAP TO OPEN
        </m.button>
      </div>
    </m.div>
  )
}

function Unit({ value, label, i }) {
  return (
    <m.div initial={{ opacity: 0, scale: 0.85, y: 10 }} animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.7 + i * 0.14, ease: SILK }}
      className="flex flex-col items-center justify-center rounded-lg border border-gold-400/70"
      style={{
        width: 'clamp(66px, 11vw, 112px)', height: 'clamp(70px, 11vw, 112px)',
        background: 'linear-gradient(180deg, rgba(14,10,14,.82), rgba(6,8,18,.88))',
        boxShadow: 'inset 0 0 0 4px rgba(0,0,0,.35), inset 0 0 0 5px rgba(217,176,97,.25), 0 10px 26px rgba(0,0,0,.45)',
      }}>
      <span className="gold-text font-serif font-medium tabular-nums" style={{ fontSize: 'clamp(26px, 4.4vw, 46px)', lineHeight: 1 }}>
        {String(value).padStart(2, '0')}
      </span>
      <span className="mt-1 font-serif text-ivory-100/85" style={{ fontSize: 'clamp(11px, 1.3vw, 14px)', letterSpacing: '.12em' }}>{label}</span>
    </m.div>
  )
}

function Countdown() {
  const t = useCountdown(WEDDING.dateTimeISO)
  return (
    <m.div className="flex flex-col items-center" exit={{ opacity: 0, y: -16, transition: { duration: 0.5 } }}>
      <m.p {...rise(0.15, 1)} className="gold-text font-serif font-light"
        style={{ fontSize: 'clamp(17px, 2.6vw, 28px)', letterSpacing: '.3em', paddingLeft: '.3em' }}>
        THE BIG DAY IS COMING
      </m.p>
      <m.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.9, delay: 0.4 }}>
        <Divider style={{ width: 'min(50vw, 200px)', margin: '10px 0 16px' }} />
      </m.div>
      {t.done ? (
        <p className="gold-text font-callig text-4xl">اليوم يوم الفرح ♡</p>
      ) : (
        <div className="flex gap-2 sm:gap-4">
          <Unit i={0} value={t.days} label="Days" />
          <Unit i={1} value={t.hours} label="Hours" />
          <Unit i={2} value={t.minutes} label="Minutes" />
          <Unit i={3} value={t.seconds} label="Seconds" />
        </div>
      )}
    </m.div>
  )
}

function InvitationCard({ onBook, onReplay }) {
  return (
    <m.div className="pointer-events-auto absolute inset-0 z-40 flex flex-col items-center justify-center px-4 py-6"
      style={{ perspective: 1400 }} onClick={stop}>
      <m.div
        initial={{ y: '110vh', rotateX: 20, scale: 0.94 }}
        animate={{ y: 0, rotateX: 0, scale: 1 }}
        transition={{ duration: 1.9, ease: [0.16, 1, 0.3, 1] }}
        className="paper relative w-full overflow-hidden rounded-md"
        style={{ maxWidth: 440, maxHeight: 'calc(100dvh - 90px)', willChange: 'transform', boxShadow: '0 40px 80px rgba(0,0,0,.7), 0 0 0 1px rgba(201,163,90,.45)', fontSize: 'min(16px, 3.9vw)' }}>
        <div className="absolute" style={{ inset: 10, border: '1.5px solid #c49b4f', borderRadius: 3 }} />
        <div className="absolute" style={{ inset: 15, border: '1px solid #d4b06a' }} />
        <Corners dark size="18%" inset="6px" />
        <RoseCluster style={{ left: -26, top: -22, width: 130, height: 104, transform: 'rotate(180deg) scaleX(-1)' }} />
        <RoseCluster flip style={{ right: -26, bottom: -24, width: 130, height: 104 }} />

        <div dir="rtl" className="font-ar relative flex h-full max-h-[inherit] flex-col items-center overflow-y-auto text-center" style={{ padding: '2.1em 2.2em 1.9em' }}>
          <m.div initial={{ opacity: 0, scale: 0.6, rotate: -20 }} animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.1, delay: 1.3, ease: SILK }} style={{ filter: 'drop-shadow(0 4px 6px rgba(90,60,15,.35))' }}>
            <Monogram variant="seal" size={58} />
          </m.div>
          <m.p {...rise(1.5, 0.9)} className="gold-ink font-callig" style={{ fontSize: '1.7em', marginTop: '.25em' }}>بكل الحب والفرح</m.p>
          <m.p {...rise(1.65, 0.9)} style={{ fontSize: '1.05em', color: '#4a3618', marginTop: '.1em' }}>يسعدنا دعوتكم لمشاركتنا أجمل لحظات العمر</m.p>
          <m.div {...rise(1.85, 1)} className="flex items-center justify-center" style={{ gap: '.4em', margin: '.45em 0 .15em' }}>
            <span className="gold-ink font-callig" style={{ fontSize: '2.9em', lineHeight: 1.3 }}>{WEDDING.groomAr}</span>
            <Heart style={{ width: '1.4em', height: '1.3em', marginTop: '.4em' }} />
            <span className="gold-ink font-callig" style={{ fontSize: '2.9em', lineHeight: 1.3 }}>{WEDDING.brideAr}</span>
          </m.div>
          <m.p {...rise(2.0, 0.9)} className="font-callig" style={{ fontSize: '1.45em', color: '#3a2a14' }}>لحضور حفل زفافنا</m.p>
          <m.div {...rise(2.2, 0.9)} className="flex w-full items-center justify-between rounded-md" style={{ marginTop: '.8em', padding: '.5em .9em', border: '1px solid #c9a35a', background: 'rgba(255,250,236,.65)' }}>
            <div className="flex-1">
              <p style={{ fontSize: '1em', color: '#4a3618' }}>{WEDDING.dayAr}</p>
              <p className="font-bold" style={{ fontSize: '1.35em', color: '#2e2010' }}><bdi dir="ltr">{WEDDING.dateDisplay}</bdi></p>
            </div>
            <CalendarDays style={{ width: '1.5em', height: '1.5em', color: '#9a7130' }} strokeWidth={1.6} />
          </m.div>
          <m.div {...rise(2.35, 0.9)} className="flex w-full items-center justify-between rounded-md" style={{ marginTop: '.5em', padding: '.55em .9em', border: '1px solid #c9a35a', background: 'rgba(255,250,236,.65)' }}>
            <p className="flex-1 font-bold" style={{ fontSize: '1.2em', color: '#2e2010' }}>{WEDDING.venueAr}</p>
            <MapPin style={{ width: '1.4em', height: '1.4em', color: '#9a7130' }} strokeWidth={1.6} />
          </m.div>
          <m.p {...rise(2.5, 0.9)} style={{ fontSize: '1.05em', lineHeight: 1.75, color: '#4a3618', marginTop: '.7em' }}>
            وجودكم بيننا يزيد فرحتنا،<br />وننتظر حضوركم بكل الحب.
          </m.p>

          <m.div {...rise(2.7, 0.9)} dir="ltr" className="flex w-full flex-col" style={{ marginTop: '1em' }}>
            <a href={mapsUrl()} target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-full font-serif font-semibold transition hover:brightness-125 active:scale-95"
              style={{ minHeight: 48, fontSize: '1.05em', letterSpacing: '.04em', color: '#f6e3a8', background: 'linear-gradient(180deg, #1a2546, #0b1328)', border: '1px solid #c9a35a', boxShadow: '0 6px 16px rgba(10,18,40,.3), inset 0 0 0 3px rgba(201,163,90,.18)' }}>
              <MapPin className="h-5 w-5 text-gold-300" /> Open Wedding Location
            </a>
          </m.div>
        </div>
        {/* one slow sweep of light across the paper */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-1/3 overflow-hidden">
          <div className="sheen-once h-full w-1/2" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,246,214,.55), transparent)', willChange: 'transform' }} />
        </div>
      </m.div>

      <m.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3, duration: 0.9 }}
        className="mt-4 flex items-center gap-3">
        <button onClick={onBook} className="flex min-h-11 items-center gap-2 rounded-full border border-gold-400/60 bg-black/55 px-4 font-ar text-gold-200 transition hover:bg-black/70">
          <BookOpen className="h-4 w-4" /> تصفح كتاب الدعوة
        </button>
        <button onClick={onReplay} aria-label="Replay" className="flex h-11 w-11 items-center justify-center rounded-full border border-gold-400/60 bg-black/55 text-gold-200 transition hover:bg-black/70">
          <RotateCcw className="h-4 w-4" />
        </button>
      </m.div>
    </m.div>
  )
}

const isPortrait = () => window.innerWidth / window.innerHeight < 0.8

export default function Film({ onBook, startAtCard = false }) {
  const [scene, setScene] = useState(startAtCard ? CARD : INTRO)
  const [tapped, setTapped] = useState(startAtCard)
  const [run, setRun] = useState(0) // bump to replay
  const timer = useRef()
  const state = useRef({ scene, tapped })
  useEffect(() => { state.current = { scene, tapped } })

  // auto-advance
  useEffect(() => {
    clearTimeout(timer.current)
    if (HOLD[scene]) timer.current = setTimeout(() => setScene((s) => Math.min(CARD, s + 1)), HOLD[scene])
    return () => clearTimeout(timer.current)
  }, [scene, run])

  const open = useCallback(() => {
    if (state.current.tapped) return
    setTapped(true)
    setTimeout(() => setScene(REVEAL), 550) // text leaves, then the curtain moves
  }, [])

  const skip = useCallback(() => setScene((s) => (s >= NAMES && s < CARD ? s + 1 : s)), [])
  const replay = () => { setScene(INTRO); setTapped(false); setRun((r) => r + 1) }

  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return
      if (state.current.scene === INTRO) open(); else skip()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, skip])

  const lit = scene >= REVEAL
  // Phones (portrait): pull the camera back and lower the hall so the couple sits under the text.
  const [portrait, setPortrait] = useState(isPortrait)
  useEffect(() => {
    const on = () => setPortrait(isPortrait())
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])
  const zoom = portrait ? { from: 0.9, to: 0.97, card: 1.02 } : { from: 1.02, to: 1.13, card: 1.2 }
  const dim = !lit ? 0.86 : scene === CARD ? 0.6 : scene === COUNTDOWN ? 0.22 : 0

  return (
    <main key={run} className="fixed inset-0 select-none overflow-hidden bg-black" onClick={skip}>
      {/* ── the hall, slowly pushed in like a camera (transform only) ── */}
      <m.div className="absolute inset-0 z-10"
        initial={{ scale: zoom.from, y: portrait ? '9vh' : 0 }}
        animate={{
          y: portrait ? '9vh' : scene >= COUNTDOWN ? '8vh' : 0,
          scale: lit ? (scene >= CARD ? zoom.card : zoom.to) : zoom.from,
        }}
        transition={{ y: { duration: 1.6, ease: SILK }, scale: { duration: scene >= CARD ? 3 : 11, ease: [0.25, 0.1, 0.25, 1] } }}
        style={{ transformOrigin: '50% 62%', willChange: 'transform' }}>
        <HallScene />
      </m.div>

      {/* light level: a black veil whose opacity changes (instead of animating filter: brightness/blur) */}
      <m.div className="pointer-events-none absolute inset-0 z-10 bg-black" initial={{ opacity: 0.86 }}
        animate={{ opacity: dim }} transition={{ duration: scene === REVEAL ? 3.2 : 1.5, delay: scene === REVEAL ? 0.5 : 0 }} />

      {/* cinematic vignette + warm bloom on the couple */}
      <div className="pointer-events-none absolute inset-0 z-[11]" style={{ background: 'radial-gradient(ellipse 60% 70% at 50% 60%, transparent 35%, rgba(0,0,0,.78) 100%)' }} />
      <m.div className="pointer-events-none absolute inset-0 z-[12]"
        initial={{ opacity: 0 }} animate={{ opacity: lit && scene < CARD ? 1 : 0 }} transition={{ duration: 2.2, delay: lit ? 1.2 : 0 }}
        style={{ background: 'radial-gradient(ellipse 22% 38% at 50% 66%, rgba(255,226,160,.2), transparent 70%)' }} />
      <div className="pointer-events-none absolute inset-0 z-[13]">{lit && <Petals count={14} />}</div>

      {/* ── names ── */}
      <AnimatePresence>
        {(scene === NAMES || scene === COUNTDOWN) && (
          <m.div key="names" className="pointer-events-none absolute inset-x-0 z-20 flex flex-col items-center text-center"
            style={{ top: portrait ? '13%' : '10%', transformOrigin: '50% 0%', willChange: 'transform' }}
            initial={{ opacity: 1 }}
            animate={{ y: scene === COUNTDOWN ? (portrait ? '-2vh' : '-4vh') : 0, scale: scene === COUNTDOWN ? 0.7 : 1 }}
            exit={{ opacity: 0, y: -24, transition: { duration: 0.7 } }}
            transition={{ duration: 1.3, ease: SILK }}>
            <m.p dir="rtl" className="gold-text glow-names font-callig"
              initial={{ opacity: 0, y: 28, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 2, ease: SILK }}
              style={{ fontSize: 'clamp(46px, 8.5vw, 104px)', lineHeight: 1.35 }}>
              {WEDDING.groomAr} <span className="font-script" style={{ fontSize: '.7em', margin: '0 .15em' }}>&</span> {WEDDING.brideAr}
            </m.p>
            <m.p className="font-serif font-light text-gold-200"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: scene === COUNTDOWN ? 0 : 1, y: 0 }}
              transition={{ duration: scene === COUNTDOWN ? 0.5 : 1.6, delay: scene === COUNTDOWN ? 0 : 1.3, ease: SILK }}
              style={{ fontSize: 'clamp(14px, 2.2vw, 24px)', letterSpacing: '.42em', paddingLeft: '.42em', textShadow: '0 2px 12px rgba(0,0,0,.8)' }}>
              ARE GETTING MARRIED
            </m.p>
          </m.div>
        )}
      </AnimatePresence>

      {/* ── countdown ── */}
      <div className="pointer-events-none absolute inset-x-0 z-20 flex justify-center" style={{ top: portrait ? '27%' : 'clamp(150px, 23%, 240px)' }}>
        <AnimatePresence>{scene === COUNTDOWN && <Countdown key="cd" />}</AnimatePresence>
      </div>

      {/* tap hint */}
      <AnimatePresence>
        {(scene === NAMES || scene === COUNTDOWN) && (
          <m.p key={'hint' + scene} initial={{ opacity: 0 }} animate={{ opacity: 0.55 }} exit={{ opacity: 0 }} transition={{ delay: 2.5, duration: 1 }}
            className="pointer-events-none absolute inset-x-0 bottom-4 z-20 text-center font-serif text-xs tracking-[.3em] text-ivory-100">
            TAP TO CONTINUE
          </m.p>
        )}
      </AnimatePresence>

      {/* ── final card ── */}
      <AnimatePresence>{scene === CARD && <InvitationCard key="card" onBook={onBook} onReplay={replay} />}</AnimatePresence>

      {/* ── curtain + intro ── */}
      <m.div className="pointer-events-none absolute inset-0 z-30" animate={{ opacity: scene === CARD ? 0.6 : 1 }} transition={{ duration: 1.5 }}>
        <Curtain open={scene >= REVEAL} />
        {!lit && <div className="absolute inset-0 z-[35]"><Sparks count={30} /></div>}
      </m.div>
      <AnimatePresence>{!tapped && <Intro key="intro" onTap={(e) => { e.stopPropagation(); open() }} />}</AnimatePresence>
    </main>
  )
}

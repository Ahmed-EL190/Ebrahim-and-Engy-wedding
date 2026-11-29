import { memo, useMemo } from 'react'

const rnd = (a, b) => a + Math.random() * (b - a)
// Fewer particles on small / low-power screens
const lite = () => typeof window !== 'undefined' && (window.innerWidth < 640 || (navigator.hardwareConcurrency || 8) <= 4)

const PetalShape = ({ hue }) => (
  <svg width="18" height="14" viewBox="0 0 18 14">
    <path d="M1 7 C 4 0 14 -1 17 5 C 15 12 6 15 1 7Z" fill={hue} />
    <path d="M2 7 C 6 5 11 5 16 6" stroke="rgba(0,0,0,.15)" strokeWidth=".6" fill="none" />
  </svg>
)

const HUES = ['#f6eadb', '#b3212f', '#8e1624']

export const Petals = memo(function Petals({ count = 14 }) {
  const n = lite() ? Math.ceil(count * 0.6) : count
  const petals = useMemo(() => Array.from({ length: n }, (_, i) => ({
    left: rnd(0, 100),
    dur: rnd(13, 25),
    delay: -rnd(0, 20),
    scale: rnd(0.6, 1.4),
    drift: rnd(-110, 110) + 'px',
    spin: (Math.random() > 0.5 ? 1 : -1) * rnd(360, 900) + 'deg',
    sway: rnd(3, 6),
    hue: HUES[i % 3],
  })), [n])
  return petals.map((p, i) => (
    <div key={i} className="petal" style={{ left: `${p.left}%`, animationDuration: `${p.dur}s`, animationDelay: `${p.delay}s`, '--drift': p.drift, '--spin': p.spin }}>
      <span style={{ animationDuration: `${p.sway}s` }}>
        <span style={{ display: 'block', transform: `scale(${p.scale})` }}><PetalShape hue={p.hue} /></span>
      </span>
    </div>
  ))
})

export const Sparks = memo(function Sparks({ count = 28 }) {
  const n = lite() ? Math.ceil(count * 0.6) : count
  const sparks = useMemo(() => Array.from({ length: n }, () => ({
    left: rnd(0, 100), top: rnd(0, 100), size: rnd(2, 6), dur: rnd(2.5, 6.5), delay: -rnd(0, 6),
  })), [n])
  return sparks.map((s, i) => (
    <span key={i} className="spark" style={{ left: `${s.left}%`, top: `${s.top}%`, width: s.size, height: s.size, animationDuration: `${s.dur}s`, animationDelay: `${s.delay}s` }} />
  ))
})

const BOKEH = [[8, 12, 120], [92, 10, 140], [22, 30, 70], [78, 28, 80], [50, 6, 110], [4, 60, 90], [96, 62, 90], [35, 80, 60], [66, 84, 70]]

/** Ballroom backdrop used behind the 3D book. Static gradients + a handful of particles. */
function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden>
      <div className="absolute inset-0" style={{
        background:
          'radial-gradient(ellipse 60% 45% at 50% 38%, rgba(214,162,82,.32), transparent 70%),' +
          'radial-gradient(ellipse 35% 30% at 12% 8%, rgba(255,214,140,.22), transparent 70%),' +
          'radial-gradient(ellipse 35% 30% at 88% 8%, rgba(255,214,140,.22), transparent 70%),' +
          'radial-gradient(ellipse 80% 40% at 50% 105%, rgba(150,100,40,.35), transparent 70%),' +
          'linear-gradient(180deg, #120f17 0%, #0b0f1d 45%, #070a14 100%)',
      }} />
      {BOKEH.map(([x, y, s], i) => (
        <div key={i} className="absolute rounded-full" style={{
          left: `${x}%`, top: `${y}%`, width: s, height: s, transform: 'translate(-50%,-50%)',
          background: 'radial-gradient(circle, rgba(255,214,140,.3), rgba(255,214,140,0) 70%)',
        }} />
      ))}
      <div className="absolute inset-x-0 bottom-0 h-[28%]" style={{ background: 'linear-gradient(180deg, transparent, rgba(255,220,160,.06) 30%, rgba(0,0,0,.4))' }} />
      <Sparks count={26} />
      <Petals count={12} />
    </div>
  )
}

export default memo(Background)

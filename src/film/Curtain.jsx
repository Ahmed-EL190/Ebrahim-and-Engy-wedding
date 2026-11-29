import { memo } from 'react'
import { m } from 'framer-motion'

const OPEN = { duration: 3.4, ease: [0.65, 0, 0.25, 1] }

/** Gold embroidered vertical band along a panel's inner edge. */
function GoldTrim({ side }) {
  return (
    <div className="absolute inset-y-0" style={{ [side]: 0, width: 'clamp(14px, 2.2vw, 30px)' }}>
      <div className="absolute inset-0" style={{ background: 'linear-gradient(90deg, #7a5420, #e9c878 35%, #fff0bf 50%, #c99a45 65%, #6f4a18)' }} />
      <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 20 400">
        {Array.from({ length: 20 }, (_, i) => (
          <path key={i} d={`M10 ${i * 20 + 4} l5 6 l-5 6 l-5 -6z`} fill="#5c3c10" opacity=".55" />
        ))}
      </svg>
      <div className="absolute inset-y-0" style={{ [side === 'right' ? 'left' : 'right']: '-6px', width: 6, background: 'repeating-linear-gradient(180deg, #d9b061 0 2px, transparent 2px 5px)' }} />
    </div>
  )
}

const Panel = memo(function Panel({ side, open }) {
  const left = side === 'left'
  return (
    <m.div
      className="absolute top-0 h-full overflow-hidden"
      style={{ [side]: 0, width: '50.5%', transformOrigin: left ? 'left center' : 'right center', willChange: 'transform' }}
      initial={false}
      animate={{ scaleX: open ? 0.14 : 1 }}
      transition={OPEN}
    >
      <div className="velvet absolute -inset-x-4 inset-y-0">
        <div className={open ? 'absolute inset-0' : 'fold-sway absolute inset-0'}
          style={{ background: 'repeating-linear-gradient(90deg, transparent 0 60px, rgba(255,150,160,.06) 75px, transparent 92px 150px)' }} />
      </div>
      {/* satin highlight + soft shadow along the inner edge */}
      <div className="absolute inset-y-0" style={{ [left ? 'right' : 'left']: 0, width: '26%', background: `linear-gradient(${left ? 270 : 90}deg, rgba(255,170,160,.22), transparent)` }} />
      <div className="absolute inset-y-0" style={{ [left ? 'right' : 'left']: 0, width: '5%', background: `linear-gradient(${left ? 270 : 90}deg, rgba(0,0,0,.45), transparent)` }} />
      <GoldTrim side={left ? 'right' : 'left'} />
    </m.div>
  )
})

const Pelmet = memo(function Pelmet() {
  const swags = 6
  const w = 1200
  const sw = w / swags
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-20" style={{ height: 'clamp(70px, 13vh, 130px)' }}>
      <svg viewBox={`0 0 ${w} 130`} preserveAspectRatio="none" className="h-full w-full">
        <defs>
          <linearGradient id="pelmetV" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2a050b" /><stop offset=".55" stopColor="#62101f" /><stop offset="1" stopColor="#330710" />
          </linearGradient>
          <linearGradient id="pelmetG" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#8a6420" /><stop offset=".5" stopColor="#f6dd90" /><stop offset="1" stopColor="#8a6420" />
          </linearGradient>
        </defs>
        <path d={`M0 0 H${w} V70 ` + Array.from({ length: swags }, (_, i) => `Q${w - i * sw - sw / 2} 128 ${w - (i + 1) * sw} 70`).join(' ') + ' Z'} fill="url(#pelmetV)" />
        {Array.from({ length: swags }, (_, i) => (
          <g key={i}>
            <path d={`M${i * sw} 70 Q${i * sw + sw / 2} 128 ${(i + 1) * sw} 70`} fill="none" stroke="url(#pelmetG)" strokeWidth="4" />
            <path d={`M${i * sw + 10} 64 Q${i * sw + sw / 2} 112 ${(i + 1) * sw - 10} 64`} fill="none" stroke="#000" strokeOpacity=".3" strokeWidth="2" />
            <circle cx={i * sw} cy="72" r="7" fill="url(#pelmetG)" />
            <path d={`M${i * sw - 4} 78 L${i * sw} 106 L${i * sw + 4} 78Z`} fill="url(#pelmetG)" />
            <circle cx={i * sw} cy="108" r="3.2" fill="#f6dd90" />
          </g>
        ))}
        <rect x="0" y="0" width={w} height="10" fill="url(#pelmetG)" />
        <rect x="0" y="12" width={w} height="2" fill="#f6dd90" opacity=".6" />
      </svg>
      {/* static drop-shadow below the pelmet (cheaper than an SVG filter) */}
      <div className="absolute inset-x-0" style={{ top: '88%', height: 26, background: 'linear-gradient(180deg, rgba(0,0,0,.55), transparent)' }} />
    </div>
  )
})

export default function Curtain({ open }) {
  return (
    <div className="pointer-events-none absolute inset-0 z-30">
      {/* golden light seam that blooms as the panels part */}
      <m.div className="absolute inset-y-0 left-1/2 w-[70vw] -translate-x-1/2"
        style={{ background: 'radial-gradient(ellipse at center, rgba(255,214,140,.9), rgba(255,180,90,.25) 45%, transparent 70%)', willChange: 'transform, opacity' }}
        initial={{ scaleX: 0, opacity: 0 }}
        animate={open ? { scaleX: [0, 0.09, 1], opacity: [0, 1, 0] } : { scaleX: 0, opacity: 0 }}
        transition={{ duration: 3.4, times: [0, 0.15, 1], ease: 'easeInOut' }} />
      <Panel side="left" open={open} />
      <Panel side="right" open={open} />
      <m.div className="absolute inset-0" initial={false} animate={{ opacity: open ? 0 : 1 }} transition={{ duration: 1.2 }}
        style={{ background: 'radial-gradient(ellipse 55% 45% at 50% 50%, transparent 30%, rgba(0,0,0,.45) 100%)' }} />
      <Pelmet />
    </div>
  )
}

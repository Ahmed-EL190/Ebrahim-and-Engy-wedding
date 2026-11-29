import { Corners, Rings, Divider, RoseCluster } from './Ornaments'
import { WEDDING } from '../config'

function Bow() {
  return (
    <svg viewBox="0 0 120 120" style={{ position: 'absolute', left: '4%', top: '36%', width: '30%', overflow: 'visible' }}>
      <defs>
        <linearGradient id="satin" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fbe9b8" /><stop offset=".3" stopColor="#d8b46a" />
          <stop offset=".55" stopColor="#f6dfa0" /><stop offset=".8" stopColor="#b08533" /><stop offset="1" stopColor="#e9cf8d" />
        </linearGradient>
      </defs>
      <g fill="url(#satin)" stroke="#9c762d" strokeWidth=".8">
        <path d="M60 60 L44 112 L54 106 L58 116 L64 64Z" />
        <path d="M60 60 L80 108 L70 104 L68 114 L58 64Z" />
        <path d="M60 60 C 30 30 4 34 8 56 C 12 78 40 74 60 60Z" />
        <path d="M60 60 C 90 30 116 34 112 56 C 108 78 80 74 60 60Z" />
        <path d="M60 60 C 40 50 22 52 22 58" fill="none" stroke="#a37b30" />
        <path d="M60 60 C 80 50 98 52 98 58" fill="none" stroke="#a37b30" />
        <ellipse cx="60" cy="60" rx="11" ry="10" />
      </g>
      <circle cx="60" cy="60" r="6.5" fill="#fff" stroke="#c9a456" strokeWidth="1.5" />
      <circle cx="60" cy="60" r="3" fill="#e9eef8" />
    </svg>
  )
}

export default function Cover() {
  return (
    <div className="leather absolute inset-0" style={{ borderRadius: '0.15em 0.5em 0.5em 0.15em' }}>
      {/* embossed damask pattern */}
      <div className="absolute inset-0 opacity-[.07]" style={{
        backgroundImage: 'radial-gradient(circle at 50% 50%, #fff 0.08em, transparent 0.1em), radial-gradient(circle at 0 0, transparent 0.9em, #fff 0.95em, transparent 1.05em)',
        backgroundSize: '2em 2em, 2em 2em',
      }} />
      {/* spine hinge */}
      <div className="absolute inset-y-0 left-0" style={{ width: '7%', background: 'linear-gradient(90deg, rgba(0,0,0,.6), rgba(255,255,255,.06) 60%, rgba(0,0,0,.35))' }} />
      {/* gold frame */}
      <div className="absolute" style={{ inset: '5%', border: '0.1em solid #c9a35a', borderRadius: '0.2em' }} />
      <div className="absolute" style={{ inset: '6.6%', border: '0.04em solid rgba(214,180,110,.7)' }} />
      <Corners size="19%" inset="3.6%" />

      {/* satin ribbon */}
      <div className="absolute inset-y-0" style={{
        left: '15%', width: '8%',
        background: 'linear-gradient(90deg, #a07a2f, #f2d796 30%, #d1aa5c 55%, #fbe7b0 75%, #9b742a)',
        boxShadow: '0.1em 0 0.4em rgba(0,0,0,.5)',
      }} />
      <Bow />

      {/* title block */}
      <div className="absolute flex flex-col items-center text-center" style={{ left: '28%', right: '8%', top: '16%' }}>
        <Rings style={{ width: '4.6em', filter: 'drop-shadow(0 0.15em 0.2em rgba(0,0,0,.5))' }} />
        <p dir="rtl" className="gold-text font-callig" style={{ fontSize: '2.8em', lineHeight: 1.45, marginTop: '0.4em' }}>
          {WEDDING.groomAr} <span className="font-script" style={{ fontSize: '0.8em' }}>&</span> {WEDDING.brideAr}
        </p>
        <Divider style={{ width: '8em', margin: '0.35em 0' }} />
        <p className="gold-text font-script" style={{ fontSize: '2.05em', lineHeight: 1.2 }}>Wedding Invitation</p>
        <p className="font-serif tracking-[0.22em]" style={{ fontSize: '0.78em', color: '#d9b97a', marginTop: '0.6em' }}>
          {WEDDING.groomEn.toUpperCase()} &amp; {WEDDING.brideEn.toUpperCase()}
        </p>
        <p className="font-serif tracking-[0.3em]" style={{ fontSize: '0.72em', color: '#bfa06a', marginTop: '0.3em' }}>10 · 03 · 2027</p>
      </div>

      <RoseCluster style={{ left: '-0.6em', bottom: '-0.8em', width: '12em', height: '9.6em' }} />
      {/* soft light sweep */}
      <div className="pointer-events-none absolute inset-0" style={{ background: 'linear-gradient(115deg, rgba(255,255,255,.10) 0%, transparent 35%, transparent 65%, rgba(255,255,255,.04) 100%)' }} />
    </div>
  )
}

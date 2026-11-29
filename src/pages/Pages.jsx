import { CalendarDays, MapPin, ExternalLink } from 'lucide-react'
import { PaperFrame, NavyFrame } from './Frames'
import { Rings, Heart, Divider, RoseCluster } from '../components/Ornaments'
import CoupleIllustration from '../components/CoupleIllustration'
import useCountdown from '../hooks/useCountdown'
import { WEDDING, mapsUrl } from '../config'

const stop = (e) => e.stopPropagation()

/* 1 ─ Couple illustration */
export function CouplePage() {
  return (
    <div className="paper absolute inset-0">
      <div className="absolute overflow-hidden" style={{ inset: '5.5%', borderRadius: '0.2em', boxShadow: 'inset 0 0 1.4em rgba(120,80,30,.35)' }}>
        <CoupleIllustration className="h-full w-full" />
      </div>
      <div className="absolute" style={{ inset: '3.2%', border: '0.09em solid #c49b4f' }} />
      <div className="absolute" style={{ inset: '5.5%', border: '0.05em solid #d9b977' }} />
      <RoseCluster style={{ left: '-1.4em', bottom: '-1.6em', width: '10em', height: '8em' }} />
    </div>
  )
}

/* 2 ─ Invitation text (exact wording) */
export function InvitationPage() {
  return (
    <PaperFrame className="justify-between">
      <div>
        <p className="gold-ink font-callig" style={{ fontSize: '1.6em', lineHeight: 1.3 }}>بكل الحب والفرح</p>
        <p style={{ fontSize: '0.98em', marginTop: '0.3em', color: '#4a3618' }}>يسعدنا دعوتكم لمشاركتنا أجمل لحظات العمر</p>
      </div>

      <div className="flex items-center justify-center" style={{ gap: '0.35em', margin: '0.2em 0' }}>
        <span className="gold-ink font-callig" style={{ fontSize: '3em', lineHeight: 1.35 }}>{WEDDING.groomAr}</span>
        <Heart style={{ width: '1.5em', height: '1.4em', marginTop: '0.4em' }} />
        <span className="gold-ink font-callig" style={{ fontSize: '3em', lineHeight: 1.35 }}>{WEDDING.brideAr}</span>
      </div>

      <p className="font-callig" style={{ fontSize: '1.45em', color: '#3a2a14' }}>لحضور حفل زفافنا</p>

      <div className="flex w-full flex-col" style={{ gap: '0.5em', marginTop: '0.3em' }}>
        <div className="flex items-center justify-between rounded-[0.4em]" style={{ padding: '0.45em 0.8em', border: '0.07em solid #c9a35a', background: 'rgba(255,250,236,.6)' }}>
          <div className="flex-1">
            <p style={{ fontSize: '0.95em', color: '#4a3618' }}>{WEDDING.dayAr}</p>
            <p className="font-bold" style={{ fontSize: '1.3em', color: '#2e2010' }}><bdi dir="ltr">{WEDDING.dateDisplay}</bdi></p>
          </div>
          <CalendarDays style={{ width: '1.5em', height: '1.5em', color: '#9a7130' }} strokeWidth={1.6} />
        </div>
        <div className="flex items-center justify-between rounded-[0.4em]" style={{ padding: '0.5em 0.8em', border: '0.07em solid #c9a35a', background: 'rgba(255,250,236,.6)' }}>
          <p className="flex-1 font-bold" style={{ fontSize: '1.15em', color: '#2e2010' }}>{WEDDING.venueAr}</p>
          <MapPin style={{ width: '1.4em', height: '1.4em', color: '#9a7130' }} strokeWidth={1.6} />
        </div>
      </div>

      <p style={{ fontSize: '0.98em', lineHeight: 1.7, color: '#4a3618', marginTop: '0.4em' }}>
        وجودكم بيننا يزيد فرحتنا،<br />وننتظر حضوركم بكل الحب.
      </p>
    </PaperFrame>
  )
}

/* 3 ─ Countdown */
function Unit({ value, label }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center" style={{
      padding: '0.8em 0.1em', border: '0.07em solid #c9a35a', borderRadius: '0.35em',
      background: 'linear-gradient(180deg, rgba(10,18,40,.9), rgba(18,30,60,.9))',
      boxShadow: 'inset 0 0 0 0.18em rgba(10,18,40,1), inset 0 0 0 0.23em rgba(201,163,90,.45)',
    }}>
      <span className="gold-text font-serif font-semibold tabular-nums" style={{ fontSize: '2.3em', lineHeight: 1 }}>
        {String(value).padStart(2, '0')}
      </span>
      <span className="font-serif" style={{ fontSize: '0.78em', color: '#ecd9ac', marginTop: '0.3em' }}>{label}</span>
    </div>
  )
}

function Palace() {
  return (
    <svg viewBox="0 0 300 110" className="w-full" style={{ display: 'block' }}>
      <defs>
        <linearGradient id="palaceGlow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd98a" stopOpacity=".0" />
          <stop offset="1" stopColor="#ffcf73" stopOpacity=".35" />
        </linearGradient>
      </defs>
      <rect width="300" height="110" fill="url(#palaceGlow)" />
      <g fill="#1b2442">
        {[18, 46, 254, 282].map((x) => (
          <g key={x}><rect x={x - 1.5} y="40" width="3" height="60" /><path d={`M${x} 34 l-12 10 h24z M${x} 30 l-10 14 h20z`} /></g>
        ))}
        <rect x="70" y="56" width="160" height="44" />
        <path d="M118 56 Q150 14 182 56Z" />
        <rect x="62" y="44" width="12" height="56" /><path d="M60 44 l8 -12 l8 12z" />
        <rect x="226" y="44" width="12" height="56" /><path d="M224 44 l8 -12 l8 12z" />
        <rect x="0" y="98" width="300" height="12" />
      </g>
      <g fill="#ffd57e">
        {[84, 102, 120, 138, 156, 174, 192, 210].map((x) => <rect key={x} x={x} y="68" width="7" height="14" rx="3.5" opacity=".9" />)}
        <rect x="143" y="76" width="14" height="22" rx="7" />
        <circle cx="150" cy="40" r="2" />
      </g>
      <g fill="#ffe7ad">
        {[30, 90, 140, 200, 250, 280, 10, 170].map((x, i) => <circle key={i} cx={x} cy={8 + (i * 13) % 26} r=".9" opacity=".8" />)}
      </g>
    </svg>
  )
}

export function CountdownPage() {
  const t = useCountdown(WEDDING.dateTimeISO)
  return (
    <NavyFrame className="justify-start">
      <Rings style={{ width: '3.6em', marginTop: '0.1em' }} />
      <p className="gold-text font-callig" style={{ fontSize: '1.8em', marginTop: '0.2em' }}>العدد التنازلي للفرح</p>
      <Divider style={{ width: '9em', margin: '0.35em 0 1.3em' }} />
      {t.done ? (
        <p className="gold-text font-callig" style={{ fontSize: '1.9em', margin: '1em 0' }}>اليوم يوم الفرح ♡</p>
      ) : (
        <div dir="ltr" className="flex w-full" style={{ gap: '0.45em' }}>
          <Unit value={t.days} label="Days" />
          <Unit value={t.hours} label="Hours" />
          <Unit value={t.minutes} label="Minutes" />
          <Unit value={t.seconds} label="Seconds" />
        </div>
      )}
      <p style={{ fontSize: '1.2em', color: '#ecd9ac', marginTop: '1.3em' }}>
        حتى {WEDDING.dayAr} <bdi dir="ltr">{WEDDING.dateDisplay}</bdi>
      </p>
      <div className="mt-auto w-full overflow-hidden" style={{ borderRadius: '0.3em', marginBottom: '-0.4em' }}>
        <Palace />
      </div>
    </NavyFrame>
  )
}

/* 4 ─ Location */
function MapArt() {
  return (
    <svg viewBox="0 0 260 150" className="w-full" style={{ display: 'block' }}>
      <rect width="260" height="150" fill="#eef0ea" />
      <g fill="#dfe6d6">
        <rect x="10" y="10" width="70" height="40" rx="4" /><rect x="170" y="90" width="80" height="50" rx="4" />
        <rect x="100" y="104" width="50" height="36" rx="4" />
      </g>
      <path d="M-5 60 C 60 50 120 80 265 62" stroke="#fff" strokeWidth="9" fill="none" />
      <path d="M-5 60 C 60 50 120 80 265 62" stroke="#f4d58a" strokeWidth="4" fill="none" />
      <path d="M140 -5 C 130 60 150 100 135 155" stroke="#fff" strokeWidth="7" fill="none" />
      <path d="M40 155 L 90 -5 M200 -5 L 230 155 M-5 120 L 265 110" stroke="#fff" strokeWidth="4" fill="none" />
      <path d="M0 140 C 60 128 110 150 160 132 S 240 120 260 128" stroke="#b9d3e6" strokeWidth="6" fill="none" />
      <g transform="translate(138 70)">
        <ellipse cy="18" rx="7" ry="2.5" fill="#000" opacity=".2" />
        <path d="M0 18 C -4 8 -12 2 -12 -8 A12 12 0 0 1 12 -8 C 12 2 4 8 0 18Z" fill="#d93a33" />
        <circle cy="-8" r="4.5" fill="#fff" />
      </g>
    </svg>
  )
}

export function LocationPage() {
  return (
    <PaperFrame className="justify-start">
      <MapPin style={{ width: '1.6em', height: '1.6em', color: '#9a7130' }} strokeWidth={1.8} />
      <p className="gold-ink font-callig" style={{ fontSize: '1.85em', marginTop: '0.1em' }}>موقع الحفل</p>
      <p className="font-bold" style={{ fontSize: '1.3em', color: '#2e2010', marginTop: '0.1em' }}>{WEDDING.venueAr}</p>
      <Divider dark style={{ width: '8em', margin: '0.4em 0 0.6em' }} />

      <a href={mapsUrl()} target="_blank" rel="noopener noreferrer" onClick={stop} onPointerDown={stop}
        className="relative block w-full overflow-hidden transition-transform hover:scale-[1.02]"
        style={{ borderRadius: '0.4em', border: '0.08em solid #c9a35a', boxShadow: '0 0.3em 0.9em rgba(90,60,20,.25)' }}
        aria-label="Open the wedding location in Google Maps">
        <MapArt />
        <span dir="rtl" className="absolute left-1/2 top-[14%] -translate-x-1/2 whitespace-nowrap rounded font-bold"
          style={{ fontSize: '0.8em', background: '#fff', color: '#222', padding: '0.2em 0.6em', boxShadow: '0 0.1em 0.4em rgba(0,0,0,.2)' }}>
          {WEDDING.venueAr}
        </span>
      </a>

      <a href={mapsUrl()} target="_blank" rel="noopener noreferrer" onClick={stop} onPointerDown={stop}
        dir="ltr"
        className="group mt-auto flex items-center justify-center rounded-full font-serif font-semibold transition-all hover:brightness-125 active:scale-95"
        style={{
          gap: '0.5em', padding: '0.6em 1.4em', fontSize: '1.05em', color: '#f6e3a8',
          background: 'linear-gradient(180deg, #1a2546, #0b1328)', border: '0.08em solid #c9a35a',
          boxShadow: '0 0.3em 0.8em rgba(10,18,40,.35), inset 0 0 0 0.12em rgba(201,163,90,.3)',
        }}>
        <MapPin style={{ width: '1.15em', height: '1.15em' }} className="text-gold-300" />
        Open Wedding Location
      </a>
      <span dir="ltr" className="flex items-center font-serif" style={{ fontSize: '0.8em', color: '#6b5332', marginTop: '0.45em', gap: '0.3em' }}>
        View on Google Maps <ExternalLink style={{ width: '0.9em', height: '0.9em' }} />
      </span>
    </PaperFrame>
  )
}

/* 5 ─ Blessing / thank-you page */
export function BlessingPage() {
  return (
    <PaperFrame className="justify-center">
      <Rings style={{ width: '3.6em' }} />
      <p className="gold-ink font-callig" style={{ fontSize: '2.1em', marginTop: '0.4em', lineHeight: 1.4 }}>وجودكم شرف لنا</p>
      <Divider dark style={{ width: '9em', margin: '0.7em 0' }} />
      <p style={{ fontSize: '1.15em', lineHeight: 1.95, color: '#4a3618' }}>
        بارك الله لهما وبارك عليهما<br />وجمع بينهما في خير
      </p>
      <Heart filled style={{ width: '1.3em', height: '1.2em', marginTop: '0.9em' }} />
    </PaperFrame>
  )
}

/* 6 ─ Closing page (inside back cover) */
export function ClosingPage() {
  return (
    <PaperFrame className="justify-center">
      <Rings style={{ width: '4.2em' }} />
      <p className="gold-ink font-script" dir="ltr" style={{ fontSize: '2.4em', marginTop: '0.3em', lineHeight: 1.1 }}>Save the Date</p>
      <Divider dark style={{ width: '8em', margin: '0.6em 0' }} />
      <p className="gold-ink font-callig" style={{ fontSize: '2.5em', lineHeight: 1.35 }}>
        {WEDDING.groomAr} & {WEDDING.brideAr}
      </p>
      <p className="font-bold" style={{ fontSize: '1.3em', color: '#3a2a14', marginTop: '0.4em' }}>
        {WEDDING.dayAr} · <bdi dir="ltr">{WEDDING.dateDisplay}</bdi>
      </p>
      <p style={{ fontSize: '1.1em', color: '#4a3618', marginTop: '0.2em' }}>{WEDDING.venueAr}</p>
      <RoseCluster flip style={{ right: '-3.2em', bottom: '-2.8em', width: '9em', height: '7.2em' }} />
    </PaperFrame>
  )
}

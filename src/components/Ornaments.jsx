import { useId } from 'react'

const GoldGrad = ({ id, dark = false }) => (
  <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
    {dark ? (
      <>
        <stop offset="0" stopColor="#c99a45" />
        <stop offset=".5" stopColor="#8a6420" />
        <stop offset="1" stopColor="#b8862f" />
      </>
    ) : (
      <>
        <stop offset="0" stopColor="#fff1c1" />
        <stop offset=".35" stopColor="#e2bd6a" />
        <stop offset=".6" stopColor="#a87a2c" />
        <stop offset="1" stopColor="#f0d58c" />
      </>
    )}
  </linearGradient>
)

/** Baroque corner flourish. Rotate with CSS for other corners. */
export function Corner({ className = '', dark = false, style }) {
  const id = useId()
  return (
    <svg viewBox="0 0 120 120" className={className} style={style} fill="none">
      <defs><GoldGrad id={id} dark={dark} /></defs>
      <g stroke={`url(#${id})`} strokeLinecap="round">
        <path d="M6 114 V34 Q6 6 34 6 H114" strokeWidth="2.2" />
        <path d="M16 104 V40 Q16 16 40 16 H104" strokeWidth="1" />
        <path d="M34 6 C 30 26 48 34 56 26 C 62 20 56 12 49 15 C 44 17 45 24 50 24" strokeWidth="1.6" />
        <path d="M6 34 C 26 30 34 48 26 56 C 20 62 12 56 15 49 C 17 44 24 45 24 50" strokeWidth="1.6" />
        <path d="M40 16 C 58 18 70 10 80 16 C 88 21 84 30 77 28" strokeWidth="1.2" />
        <path d="M16 40 C 18 58 10 70 16 80 C 21 88 30 84 28 77" strokeWidth="1.2" />
        <path d="M26 26 C 40 30 52 42 58 58" strokeWidth="1" />
      </g>
      <g fill={`url(#${id})`}>
        <path d="M58 58 c 6 -2 10 2 8 8 c -6 2 -10 -2 -8 -8z" />
        <circle cx="26" cy="26" r="3.2" />
        <circle cx="90" cy="16" r="1.8" />
        <circle cx="16" cy="90" r="1.8" />
        <path d="M96 6 l4 -3 l4 3 l-4 3z" />
        <path d="M6 96 l-3 4 l3 4 l3 -4z" />
      </g>
    </svg>
  )
}

export function Corners({ dark = false, size = '18%', inset = '3%' }) {
  const s = { width: size, position: 'absolute' }
  return (
    <div className="pointer-events-none absolute inset-0">
      <Corner dark={dark} style={{ ...s, top: inset, left: inset }} />
      <Corner dark={dark} style={{ ...s, top: inset, right: inset, transform: 'scaleX(-1)' }} />
      <Corner dark={dark} style={{ ...s, bottom: inset, left: inset, transform: 'scaleY(-1)' }} />
      <Corner dark={dark} style={{ ...s, bottom: inset, right: inset, transform: 'scale(-1,-1)' }} />
    </div>
  )
}

export function Rings({ className = '', style }) {
  const id = useId()
  return (
    <svg viewBox="0 0 120 70" className={className} style={style} fill="none">
      <defs>
        <GoldGrad id={id} />
        <radialGradient id={id + 'd'}>
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".6" stopColor="#dfe9ff" />
          <stop offset="1" stopColor="#9fb3d9" />
        </radialGradient>
      </defs>
      <ellipse cx="46" cy="42" rx="24" ry="22" stroke={`url(#${id})`} strokeWidth="6" />
      <ellipse cx="46" cy="42" rx="24" ry="22" stroke="#fff6d0" strokeOpacity=".5" strokeWidth="1" />
      <ellipse cx="76" cy="40" rx="24" ry="22" stroke={`url(#${id})`} strokeWidth="6" />
      <ellipse cx="76" cy="40" rx="24" ry="22" stroke="#fff6d0" strokeOpacity=".5" strokeWidth="1" />
      {/* re-draw overlap so rings interlock */}
      <path d="M58 22 A24 22 0 0 1 69 38" stroke={`url(#${id})`} strokeWidth="6" />
      <path d="M76 12 l7 6 l-7 7 l-7 -7z" fill={`url(#${id + 'd'})`} stroke="#c9a456" strokeWidth="1" />
      <path d="M70 18 l13 0" stroke="#fff" strokeOpacity=".7" strokeWidth=".6" />
    </svg>
  )
}

export function Heart({ className = '', style, filled = false }) {
  const id = useId()
  return (
    <svg viewBox="0 0 40 36" className={className} style={style}>
      <defs><GoldGrad id={id} /></defs>
      <path
        d="M20 33 C 6 23 2 16 2 10.5 C 2 5.5 6 2 10.5 2 C 14.5 2 17.6 4.3 20 8 C 22.4 4.3 25.5 2 29.5 2 C 34 2 38 5.5 38 10.5 C 38 16 34 23 20 33 Z"
        fill={filled ? `url(#${id})` : 'none'}
        stroke={`url(#${id})`}
        strokeWidth="2.6"
      />
    </svg>
  )
}

export function Divider({ className = '', style, dark = false }) {
  const id = useId()
  return (
    <svg viewBox="0 0 240 20" className={className} style={style} fill="none">
      <defs><GoldGrad id={id} dark={dark} /></defs>
      <g stroke={`url(#${id})`} strokeLinecap="round">
        <path d="M10 10 H95" strokeWidth="1.2" />
        <path d="M145 10 H230" strokeWidth="1.2" />
        <path d="M95 10 C 100 2 108 2 110 8" strokeWidth="1.2" />
        <path d="M145 10 C 140 2 132 2 130 8" strokeWidth="1.2" />
        <path d="M95 10 C 100 18 108 18 110 12" strokeWidth="1.2" />
        <path d="M145 10 C 140 18 132 18 130 12" strokeWidth="1.2" />
      </g>
      <g fill={`url(#${id})`}>
        <path d="M120 3 l6 7 l-6 7 l-6 -7z" />
        <circle cx="6" cy="10" r="2" />
        <circle cx="234" cy="10" r="2" />
      </g>
    </svg>
  )
}

const PETAL = 'M0 -6 C 22 -14 34 -34 14 -46 C 4 -50 -10 -48 -16 -40 C -26 -28 -16 -12 0 -6Z'

export function RoseDefs({ id, tone }) {
  const c = tone === 'ivory' ? ['#fffaf0', '#f3e4c8', '#d9c29a'] : ['#fff4ea', '#f2d9cc', '#d4ae9c']
  return (
    <radialGradient id={id} cx="50%" cy="40%" r="65%">
      <stop offset="0" stopColor={c[0]} />
      <stop offset=".65" stopColor={c[1]} />
      <stop offset="1" stopColor={c[2]} />
    </radialGradient>
  )
}

/** Rose drawn around (0,0), radius ≈ 50 units. */
export function RoseG({ fill, transform }) {
  return (
    <g transform={transform} stroke="#c9b083" strokeWidth=".7" strokeOpacity=".7" fill={fill}>
      {[0, 60, 120, 180, 240, 300].map((a) => <path key={'o' + a} transform={`rotate(${a})`} d={PETAL} />)}
      {[30, 102, 174, 246, 318].map((a) => <path key={'m' + a} transform={`rotate(${a}) scale(.68)`} d={PETAL} />)}
      <circle r="15" />
      <path d="M-12 -2 C -12 -14 8 -16 11 -4 C 13 6 0 11 -6 6" fill="none" strokeWidth="1.2" />
      <path d="M-6 0 C -6 -8 6 -8 6 -1 C 6 4 0 5 -2 2" fill="none" strokeWidth="1.1" />
      <path d="M-15 4 C -12 14 6 17 13 6" fill="none" strokeWidth="1" />
    </g>
  )
}

export function LeafG({ transform }) {
  return (
    <g transform={transform}>
      <path d="M0 0 C 10 -12 30 -12 40 0 C 30 12 10 12 0 0Z" fill="#7d8a5a" />
      <path d="M0 0 C 12 -4 26 -4 40 0" stroke="#a9b37f" strokeWidth="1" fill="none" />
    </g>
  )
}

export function BlossomsG({ cx, cy, w, h, count = 12 }) {
  return Array.from({ length: count }, (_, i) => {
    const a = (i * 137.5 * Math.PI) / 180
    const r = Math.sqrt((i + 0.5) / count)
    const x = cx + Math.cos(a) * r * w * 0.5
    const y = cy + Math.sin(a) * r * h * 0.5
    const rr = 2 + ((i * 7) % 3)
    return (
      <g key={i}>
        <circle cx={x} cy={y} r={rr} fill="#fffaf0" />
        <circle cx={x} cy={y} r={rr * 0.35} fill="#e6cf95" />
      </g>
    )
  })
}

/** Single rose as its own SVG. */
export function Rose({ size = 60, style, className = '', rotate = 0, tone = 'ivory' }) {
  const id = useId()
  return (
    <svg viewBox="-50 -50 100 100" width={size} height={size} className={className} style={{ overflow: 'visible', ...style }}>
      <defs><RoseDefs id={id} tone={tone} /></defs>
      <RoseG fill={`url(#${id})`} transform={`rotate(${rotate})`} />
    </svg>
  )
}

/** Cluster of roses, leaves and small blossoms. Size it with style width/height. */
export function RoseCluster({ flip = false, style }) {
  const id = useId()
  return (
    <svg viewBox="0 0 160 128" style={{ position: 'absolute', overflow: 'visible', pointerEvents: 'none', transform: flip ? 'scaleX(-1)' : undefined, ...style }}>
      <defs>
        <RoseDefs id={id + 'a'} tone="ivory" />
        <RoseDefs id={id + 'b'} tone="blush" />
      </defs>
      <LeafG transform="translate(78 30) rotate(-30) scale(1.2)" />
      <LeafG transform="translate(30 70) rotate(200) scale(1.1)" />
      <LeafG transform="translate(62 28) rotate(-100)" />
      <LeafG transform="translate(118 96) rotate(10) scale(1.1)" />
      <BlossomsG cx={118} cy={52} w={60} h={36} />
      <BlossomsG cx={30} cy={34} w={44} h={32} count={9} />
      <RoseG fill={`url(#${id}a)`} transform="translate(46 80) rotate(15) scale(.72)" />
      <RoseG fill={`url(#${id}b)`} transform="translate(102 92) rotate(-25) scale(.56)" />
      <RoseG fill={`url(#${id}a)`} transform="translate(76 52) rotate(40) scale(.46)" />
    </svg>
  )
}

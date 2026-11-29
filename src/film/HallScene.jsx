import { memo } from 'react'
import { CoupleFigures } from '../components/CoupleIllustration'
import { RoseDefs, RoseG, LeafG, BlossomsG } from '../components/Ornaments'

/* Couple native centre ≈ (178, 300), feet ≈ y 382. Placed at (800, 640) × 2.15. */
const S = 2.15
const CX = 800
const FEET = 640 + (382 - 300) * S // ≈ 816
const coupleT = `translate(${CX - 178 * S} ${640 - 300 * S}) scale(${S})`

function Chandelier({ x, y, s = 1, drop = 80 }) {
  const arms = [-3, -2, -1, 0, 1, 2, 3]
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <line x1="0" y1={-drop - 200} x2="0" y2="0" stroke="#7a5a2a" strokeWidth="2" />
      <circle r="90" fill="url(#bulbGlow)" opacity=".55" />
      <path d="M-70 10 Q0 60 70 10" fill="none" stroke="#c9a35a" strokeWidth="3" />
      <path d="M-46 -14 Q0 22 46 -14" fill="none" stroke="#c9a35a" strokeWidth="2.5" />
      <path d="M-90 30 Q0 96 90 30" fill="none" stroke="#b8913f" strokeWidth="2" opacity=".8" />
      {arms.map((a) => (
        <g key={a}>
          <circle cx={a * 23} cy={14 + Math.abs(a) * -2 + (a * a) * 1.5} r="9" fill="url(#bulb)" />
          <path d={`M${a * 23} ${22 + a * a * 1.5} l-2 14 l2 6 l2 -6z`} fill="#fff4d6" opacity=".7" />
        </g>
      ))}
      {[-2, -1, 0, 1, 2].map((a) => (
        <circle key={'t' + a} cx={a * 22} cy={-18 + a * a * 1.5} r="6" fill="url(#bulb)" />
      ))}
      {Array.from({ length: 11 }, (_, i) => (
        <path key={'c' + i} d={`M${-80 + i * 16} ${32 + Math.abs(i - 5) * -3 + 40} l-2 12 l2 5 l2 -5z`} fill="#fff7e2" opacity=".55" />
      ))}
      <circle cy="78" r="5" fill="url(#bulb)" />
    </g>
  )
}

function Glint({ x, y, s = 1 }) {
  return <path d={`M${x} ${y - 14 * s} Q${x + 1.5 * s} ${y - 1.5 * s} ${x + 14 * s} ${y} Q${x + 1.5 * s} ${y + 1.5 * s} ${x} ${y + 14 * s} Q${x - 1.5 * s} ${y + 1.5 * s} ${x - 14 * s} ${y} Q${x - 1.5 * s} ${y - 1.5 * s} ${x} ${y - 14 * s}Z`} fill="#fff8e1" opacity=".85" />
}

function FloralStand({ x, flip = false }) {
  return (
    <g transform={`translate(${x} ${FEET}) ${flip ? 'scale(-1 1)' : ''}`}>
      {/* gold pedestal */}
      <path d="M-22 0 L-14 -150 L14 -150 L22 0Z" fill="url(#goldV)" />
      <ellipse cy="-150" rx="34" ry="8" fill="#e9c878" />
      <ellipse cy="0" rx="30" ry="6" fill="#6f4a18" />
      {/* arrangement */}
      <g transform="translate(0 -190)">
        <LeafG transform="translate(-60 30) rotate(160) scale(1.6)" />
        <LeafG transform="translate(40 10) rotate(-20) scale(1.7)" />
        <LeafG transform="translate(10 60) rotate(70) scale(1.4)" />
        <LeafG transform="translate(-30 -40) rotate(-120) scale(1.3)" />
        <BlossomsG cx={-55} cy={-5} w={70} h={60} count={14} />
        <BlossomsG cx={60} cy={30} w={60} h={60} count={12} />
        <RoseG fill="url(#roseA)" transform="translate(-20 10) scale(.9)" />
        <RoseG fill="url(#roseB)" transform="translate(38 -14) rotate(30) scale(.7)" />
        <RoseG fill="url(#roseA)" transform="translate(16 44) rotate(-20) scale(.72)" />
        <RoseG fill="url(#roseA)" transform="translate(-58 40) rotate(50) scale(.6)" />
        <RoseG fill="url(#roseB)" transform="translate(-4 -40) rotate(10) scale(.62)" />
      </g>
    </g>
  )
}

function HallScene() {
  const arches = [160, 480, 800, 1120, 1440]
  return (
    <svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
      <defs>
        <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#140c0a" /><stop offset=".6" stopColor="#2a1a10" /><stop offset="1" stopColor="#1a100a" />
        </linearGradient>
        <linearGradient id="archGlow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd48a" stopOpacity=".55" /><stop offset=".7" stopColor="#a8682a" stopOpacity=".35" /><stop offset="1" stopColor="#3a2414" stopOpacity=".2" />
        </linearGradient>
        <linearGradient id="archCenter" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff0c8" stopOpacity=".9" /><stop offset=".7" stopColor="#e2a85a" stopOpacity=".55" /><stop offset="1" stopColor="#6a4220" stopOpacity=".3" />
        </linearGradient>
        <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4a3220" /><stop offset=".4" stopColor="#2c1d12" /><stop offset="1" stopColor="#0e0806" />
        </linearGradient>
        <linearGradient id="goldV" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#7a5420" /><stop offset=".5" stopColor="#f0d58c" /><stop offset="1" stopColor="#7a5420" />
        </linearGradient>
        <radialGradient id="bulb"><stop offset="0" stopColor="#fffbe8" /><stop offset=".5" stopColor="#ffd98a" /><stop offset="1" stopColor="#ffb648" stopOpacity="0" /></radialGradient>
        <radialGradient id="bulbGlow"><stop offset="0" stopColor="#ffd98a" stopOpacity=".7" /><stop offset="1" stopColor="#ffb648" stopOpacity="0" /></radialGradient>
        <linearGradient id="spot" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff6dc" stopOpacity=".4" /><stop offset="1" stopColor="#ffe2a6" stopOpacity=".05" />
        </linearGradient>
        <radialGradient id="pool"><stop offset="0" stopColor="#ffe7b0" stopOpacity=".55" /><stop offset="1" stopColor="#ffe7b0" stopOpacity="0" /></radialGradient>
        <linearGradient id="reflFade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".5" /><stop offset=".5" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id="reflMask"><rect x="0" y={FEET} width="1600" height="400" fill="url(#reflFade)" /></mask>
        <linearGradient id="runner" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#efe1c3" stopOpacity=".55" /><stop offset="1" stopColor="#f7eedb" stopOpacity=".9" />
        </linearGradient>
        <RoseDefs id="roseA" tone="ivory" />
        <RoseDefs id="roseB" tone="blush" />
      </defs>

      {/* walls & arches */}
      <rect width="1600" height="1000" fill="url(#wall)" />
      {arches.map((x, i) => (
        <g key={x}>
          <path d={`M${x - 110} 700 V300 A110 110 0 0 1 ${x + 110} 300 V700Z`} fill={i === 2 ? 'url(#archCenter)' : 'url(#archGlow)'} />
          <path d={`M${x - 110} 700 V300 A110 110 0 0 1 ${x + 110} 300 V700`} fill="none" stroke="#b8913f" strokeWidth="5" opacity=".7" />
          <path d={`M${x} 190 V700 M${x - 110} 420 H${x + 110}`} stroke="#5a3a1c" strokeWidth="3" opacity=".5" />
          {i < 4 && (
            <g>
              <rect x={x + 140} y="150" width="40" height="560" fill="#24170e" />
              <rect x={x + 146} y="150" width="6" height="560" fill="#c9a35a" opacity=".35" />
              <rect x={x + 132} y="140" width="56" height="16" fill="#8a6420" />
              <rect x={x + 132} y="700" width="56" height="16" fill="#8a6420" />
            </g>
          )}
        </g>
      ))}
      <rect x="0" y="120" width="1600" height="14" fill="#8a6420" opacity=".6" />

      {/* floor with reflection */}
      <rect x="0" y="710" width="1600" height="290" fill="url(#floor)" />
      {Array.from({ length: 9 }, (_, i) => (
        <line key={i} x1={800 + (i - 4) * 60} y1="710" x2={800 + (i - 4) * 420} y2="1000" stroke="#c9a35a" strokeOpacity=".1" strokeWidth="2" />
      ))}
      <line x1="0" y1="770" x2="1600" y2="770" stroke="#c9a35a" strokeOpacity=".08" strokeWidth="2" />
      <line x1="0" y1="860" x2="1600" y2="860" stroke="#c9a35a" strokeOpacity=".08" strokeWidth="2" />
      {/* reflected arches */}
      <g opacity=".18" transform="translate(0 1420) scale(1 -1)">
        {arches.map((x, i) => <rect key={x} x={x - 110} y="600" width="220" height="100" fill={i === 2 ? '#ffe2a6' : '#c08a4a'} />)}
      </g>
      <path d="M740 740 L860 740 L1100 1000 L500 1000Z" fill="url(#runner)" opacity=".55" />

      {/* chandeliers */}
      <Chandelier x={800} y={110} s={1.25} />
      <Chandelier x={330} y={90} s={0.9} drop={40} />
      <Chandelier x={1270} y={90} s={0.9} drop={40} />
      {[[120, 60], [1480, 60], [560, 40], [1040, 40]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="56" fill="url(#bulbGlow)" opacity=".5" />
      ))}

      {[[800, 150, 1.3], [742, 176, .8], [862, 168, .9], [300, 122, .8], [360, 140, .6], [1240, 120, .8], [1300, 138, .6], [800, 80, .7]].map(([x, y, k], i) => <Glint key={i} x={x} y={y} s={k} />)}

      {/* flowers */}
      <FloralStand x={560} />
      <FloralStand x={1040} flip />

      {/* spotlight */}
      <g className="spotlight">
        <path d="M720 -20 L880 -20 L1060 830 L540 830Z" fill="url(#spot)" />
        <ellipse cx={CX} cy={FEET} rx="230" ry="44" fill="url(#pool)" />
      </g>

      {/* reflection of the couple */}
      <g mask="url(#reflMask)" opacity=".55">
        <g transform={`translate(0 ${FEET * 2}) scale(1 -1)`}>
          <CoupleFigures transform={coupleT} flat />
        </g>
      </g>
      <CoupleFigures transform={coupleT} />
    </svg>
  )
}

// The hall never changes, so React must never re-render it.
export default memo(HallScene)

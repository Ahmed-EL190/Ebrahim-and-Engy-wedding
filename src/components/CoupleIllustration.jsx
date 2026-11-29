import { useId } from 'react'

/**
 * Original illustration: bride & groom seen from behind under a floral arch.
 * The bride wears a hijab, a fully covering long-sleeved gown and a sheer veil —
 * no hair, neck, arms or hands are visible.
 */
export default function CoupleIllustration({ className = '' }) {
  const u = useId().replace(/:/g, '')
  const g = (n) => `url(#${u}${n})`

  // Roses along the arch
  const archRoses = []
  for (let y = 392; y >= 176; y -= 22) {
    archRoses.push([70 + ((y / 22) % 2 ? -5 : 5), y])
    archRoses.push([230 + ((y / 22) % 2 ? 5 : -5), y])
  }
  for (let a = 180; a <= 360; a += 13) {
    const r = (a * Math.PI) / 180
    archRoses.push([150 + Math.cos(r) * 80, 170 + Math.sin(r) * 80])
  }

  return (
    <svg viewBox="0 0 300 420" className={className} preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={u + 'sky'} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f9efd9" />
          <stop offset=".55" stopColor="#f3e2bf" />
          <stop offset="1" stopColor="#e7d0a4" />
        </linearGradient>
        <radialGradient id={u + 'sun'} cx="50%" cy="38%" r="45%">
          <stop offset="0" stopColor="#fffaf0" stopOpacity="1" />
          <stop offset="1" stopColor="#fffaf0" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={u + 'path'} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#eadbbd" />
          <stop offset="1" stopColor="#d8c39b" />
        </linearGradient>
        <linearGradient id={u + 'gown'} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#e9e2d6" />
          <stop offset=".35" stopColor="#ffffff" />
          <stop offset=".7" stopColor="#f6f1e8" />
          <stop offset="1" stopColor="#dcd3c4" />
        </linearGradient>
        <linearGradient id={u + 'hijab'} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".6" stopColor="#f5efe4" />
          <stop offset="1" stopColor="#ddd2bf" />
        </linearGradient>
        <linearGradient id={u + 'suit'} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#101015" />
          <stop offset=".5" stopColor="#262632" />
          <stop offset="1" stopColor="#0d0d12" />
        </linearGradient>
        <radialGradient id={u + 'rose'} cx="45%" cy="40%" r="60%">
          <stop offset="0" stopColor="#fffaf2" />
          <stop offset=".7" stopColor="#f2e3c6" />
          <stop offset="1" stopColor="#d3bb8f" />
        </radialGradient>
        <filter id={u + 'soft'}><feGaussianBlur stdDeviation="1.4" /></filter>
        <filter id={u + 'blur'}><feGaussianBlur stdDeviation="3" /></filter>
        <filter id={u + 'lift'} x="-20%" y="-10%" width="140%" height="130%">
          <feDropShadow dx="1.5" dy="1" stdDeviation="2" floodColor="#6b4f22" floodOpacity=".35" />
        </filter>
      </defs>

      {/* sky & distance */}
      <rect width="300" height="420" fill={g('sky')} />
      <rect width="300" height="420" fill={g('sun')} />
      {/* distant palace */}
      <g fill="#e6d3ad" opacity=".9" filter={`url(#${u}soft)`}>
        <rect x="96" y="214" width="108" height="56" />
        <path d="M128 214 Q150 176 172 214Z" />
        <rect x="88" y="196" width="10" height="74" />
        <rect x="202" y="196" width="10" height="74" />
        <path d="M86 196 L93 182 L100 196Z" />
        <path d="M200 196 L207 182 L214 196Z" />
      </g>
      {/* garden hedges */}
      <g filter={`url(#${u}blur)`} opacity=".85">
        <ellipse cx="20" cy="282" rx="60" ry="26" fill="#b7b98d" />
        <ellipse cx="280" cy="282" rx="60" ry="26" fill="#b7b98d" />
        <ellipse cx="45" cy="300" rx="50" ry="18" fill="#f6eedd" />
        <ellipse cx="255" cy="300" rx="50" ry="18" fill="#f6eedd" />
      </g>
      {/* aisle */}
      <path d="M128 270 L172 270 L300 420 L0 420Z" fill={g('path')} />
      <path d="M128 270 L0 420 M172 270 L300 420" stroke="#cdb487" strokeWidth=".8" opacity=".6" />
      {/* petals on aisle */}
      {[[60, 400], [90, 380], [210, 395], [240, 370], [120, 410], [180, 360], [70, 360], [230, 410]].map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y} rx="3" ry="1.6" fill="#f7efe2" transform={`rotate(${i * 40} ${x} ${y})`} />
      ))}

      {/* ── floral arch ── */}
      <path d="M70 420 V170 A80 80 0 0 1 230 170 V420" fill="none" stroke="#7f8a5c" strokeWidth="16" strokeLinecap="round" opacity=".9" />
      <path d="M70 420 V170 A80 80 0 0 1 230 170 V420" fill="none" stroke="#9aa673" strokeWidth="6" strokeDasharray="3 7" opacity=".9" />
      {archRoses.map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${i * 47})`}>
          <circle r={7 + (i % 3)} fill={g('rose')} stroke="#cbb388" strokeWidth=".6" />
          <path d="M-3 -1 C -3 -5 3 -5 3 -1 C 3 2 -1 3 -2 1" fill="none" stroke="#c4aa7c" strokeWidth=".8" />
          {i % 2 === 0 && <circle cx="9" cy="5" r="2.2" fill="#fffaf0" />}
          {i % 3 === 0 && <ellipse cx="-9" cy="4" rx="5" ry="2.4" fill="#6f7b4e" />}
        </g>
      ))}

      {/* shadow under couple */}
      <ellipse cx="160" cy="392" rx="92" ry="10" fill="#7a5f33" opacity=".22" filter={`url(#${u}blur)`} />

      <CoupleFigures />

      {/* foreground warm glow */}
      <rect width="300" height="420" fill={g('sun')} opacity=".25" />
    </svg>
  )
}

/**
 * Groom + bride figures only (native coords ≈ x 100–262, y 195–412).
 * Bride: hijab, fully covering long-sleeved gown, sheer veil — nothing of her body visible.
 */
export function CoupleFigures({ transform, flat = false }) {
  const u = useId().replace(/:/g, '') + 'f'
  const g = (n) => `url(#${u}${n})`
  return (
    <g transform={transform}>
      <defs>
        <linearGradient id={u + 'gown'} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#e9e2d6" />
          <stop offset=".35" stopColor="#ffffff" />
          <stop offset=".7" stopColor="#f6f1e8" />
          <stop offset="1" stopColor="#dcd3c4" />
        </linearGradient>
        <linearGradient id={u + 'hijab'} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".6" stopColor="#f5efe4" />
          <stop offset="1" stopColor="#ddd2bf" />
        </linearGradient>
        <linearGradient id={u + 'suit'} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#101015" />
          <stop offset=".5" stopColor="#262632" />
          <stop offset="1" stopColor="#0d0d12" />
        </linearGradient>
        <filter id={u + 'lift'} x="-20%" y="-10%" width="140%" height="130%">
          <feDropShadow dx="1.5" dy="1" stdDeviation="2" floodColor="#6b4f22" floodOpacity=".35" />
        </filter>
      </defs>
      {/* ── GROOM (back view) ── */}
      <g>
        {/* trousers */}
        <path d="M110 300 L113 380 L127 380 L129 314 L131 380 L145 380 L147 300Z" fill="#14141a" />
        <ellipse cx="120" cy="382" rx="9" ry="3.6" fill="#0a0a0d" />
        <ellipse cx="138" cy="382" rx="9" ry="3.6" fill="#0a0a0d" />
        {/* left arm */}
        <path d="M110 240 Q101 270 104 300 L111 301 Q112 272 117 248Z" fill="#1a1a22" />
        {/* jacket */}
        <path d="M108 240 Q114 231 128 230 Q142 231 148 240 L152 304 Q128 310 104 304Z" fill={g('suit')} />
        <path d="M128 262 V305" stroke="#000" strokeWidth=".8" opacity=".6" />
        {/* collar & neck */}
        <path d="M120 232 Q128 226 136 232 L134 236 Q128 233 122 236Z" fill="#f3f0ea" />
        <rect x="123" y="222" width="10" height="10" rx="3" fill="#c8966f" />
        {/* ears + hair */}
        <ellipse cx="116.5" cy="216" rx="2.4" ry="3.6" fill="#c8966f" />
        <ellipse cx="139.5" cy="216" rx="2.4" ry="3.6" fill="#c8966f" />
        <path d="M117 214 Q116 199 128 198 Q140 199 139 214 Q139 224 133 226 Q128 228 123 226 Q117 224 117 214Z" fill="#2a1c12" />
        <path d="M121 205 Q128 201 135 205" stroke="#4a3322" strokeWidth="1" fill="none" />
      </g>

      {/* ── BRIDE (back view, hijab) ── */}
      <g filter={flat ? undefined : `url(#${u}lift)`}>
        {/* train flowing toward viewer */}
        <path d="M146 372 Q168 412 252 410 Q262 404 252 396 Q222 392 214 372Z" fill={g('gown')} stroke="#cdbfa6" strokeWidth=".9" />
        {/* ball-gown skirt */}
        <path d="M156 262 Q146 320 132 388 Q176 400 236 390 Q218 324 190 262Z" fill={g('gown')} stroke="#cdbfa6" strokeWidth=".9" />
        <g stroke="#d9cfbf" strokeWidth=".9" fill="none" opacity=".9">
          <path d="M164 272 Q156 330 150 390" />
          <path d="M173 274 Q172 330 176 396" />
          <path d="M182 272 Q192 330 206 394" />
          <path d="M190 300 Q210 350 224 392" />
          <path d="M160 384 Q190 406 240 404" />
        </g>
        {/* lace details on skirt */}
        {[[160, 340], [178, 352], [198, 340], [170, 316], [190, 320], [210, 370], [150, 372], [182, 378]].map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y})`} opacity=".35">
            <circle r="2.2" fill="none" stroke="#cfc3ad" strokeWidth=".6" />
            <circle r=".7" fill="#cfc3ad" />
          </g>
        ))}
        {/* bodice (mostly under the hijab) */}
        <path d="M159 236 Q173 229 187 236 L192 268 Q173 274 154 268Z" fill={g('gown')} />
        {/* waist sash */}
        <path d="M155 262 Q173 268 191 262 L192 268 Q173 274 154 268Z" fill="#e8d6a8" />

        {/* long bell sleeves — covering arms and hands completely */}
        <path d="M160 240 Q150 268 148 300 Q146 308 152 310 L163 309 Q166 302 162 298 Q163 270 168 248Z" fill={g('gown')} stroke="#ddd3c3" strokeWidth=".6" />
        <path d="M186 240 Q196 268 198 300 Q200 308 194 310 L183 309 Q180 302 184 298 Q183 270 178 248Z" fill={g('gown')} stroke="#ddd3c3" strokeWidth=".6" />
        {/* lace cuffs */}
        <path d="M148 302 Q156 306 164 304" stroke="#d6c9b0" strokeWidth="1.4" fill="none" strokeDasharray="1.5 1.5" />
        <path d="M182 304 Q190 306 198 302" stroke="#d6c9b0" strokeWidth="1.4" fill="none" strokeDasharray="1.5 1.5" />

        {/* hijab: head + drape over shoulders and upper back */}
        <path
          d="M160 212 Q159 196 173 195 Q187 196 186 212 Q187 228 197 240 Q203 254 192 262 Q173 268 154 262 Q143 254 149 240 Q159 228 160 212Z"
          fill={g('hijab')}
          stroke="#c9bb9f"
          strokeWidth="1"
        />
        <g stroke="#d9cdb6" strokeWidth=".8" fill="none" opacity=".85">
          <path d="M166 222 Q160 240 156 258" />
          <path d="M173 224 Q173 244 173 264" />
          <path d="M180 222 Q186 240 190 258" />
          <path d="M162 212 Q173 206 184 212" />
        </g>
        {/* tiara band on the hijab */}
        <path d="M162 204 Q173 197 184 204" stroke="#d4b061" strokeWidth="1.6" fill="none" />
        {[164, 168.5, 173, 177.5, 182].map((x, i) => (
          <circle key={i} cx={x} cy={i === 2 ? 199.5 : i % 4 === 0 ? 203 : 201} r={i === 2 ? 1.6 : 1.1} fill="#f6e6b4" stroke="#c49b45" strokeWidth=".4" />
        ))}
        {/* small flower pin */}
        <g transform="translate(183 214)">
          <circle r="3.2" fill="#fffaf2" stroke="#d5c19a" strokeWidth=".5" />
          <circle r="1.1" fill="#e2c88a" />
        </g>

        {/* sheer veil from the crown to the floor */}
        <path
          d="M166 201 Q150 256 140 326 Q134 378 146 404 Q200 416 250 402 Q226 330 200 262 Q186 216 180 201Z"
          fill="#ffffff"
          fillOpacity=".26"
          stroke="#ffffff"
          strokeOpacity=".55"
          strokeWidth=".8"
        />
        <path d="M150 404 Q200 414 248 402" stroke="#e9dcc2" strokeWidth="1.2" fill="none" opacity=".8" strokeDasharray="2 2" />
      </g>

    </g>
  )
}

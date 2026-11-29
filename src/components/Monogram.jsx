import { useId } from 'react'
import { WEDDING } from '../config'

const L1 = (WEDDING.groomEn || 'E')[0]
const L2 = (WEDDING.brideEn || 'E')[0]

/**
 * Gold monogram.
 *  variant="line" – thin double ring that draws itself (intro screen)
 *  variant="seal" – solid embossed gold medallion (top of the invitation card)
 */
export default function Monogram({ variant = 'line', size = 120, delay = 0, className = '', style }) {
  const id = useId().replace(/:/g, '')
  const seal = variant === 'seal'
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} className={className} style={style} aria-hidden>
      <defs>
        <linearGradient id={id + 'g'} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff3c2" /><stop offset=".35" stopColor="#e6c273" />
          <stop offset=".6" stopColor="#a87a2c" /><stop offset="1" stopColor="#f3d98b" />
        </linearGradient>
        <radialGradient id={id + 'd'} cx=".35" cy=".3" r=".9">
          <stop offset="0" stopColor="#f8e3a0" /><stop offset=".55" stopColor="#c99a45" /><stop offset="1" stopColor="#8a6420" />
        </radialGradient>
      </defs>
      {seal ? (
        <>
          <circle cx="60" cy="60" r="56" fill={`url(#${id}d)`} />
          <circle cx="60" cy="60" r="50" fill="none" stroke="#6f4a18" strokeOpacity=".55" strokeWidth="1.2" />
          <circle cx="60" cy="60" r="45" fill="none" stroke="#fff3c2" strokeOpacity=".55" strokeWidth=".8" strokeDasharray="1.5 3.2" />
          <circle cx="60" cy="60" r="56" fill="none" stroke="#fff3c2" strokeOpacity=".5" strokeWidth="1" />
        </>
      ) : (
        <>
          <circle className="draw" style={{ '--len': 352, '--dur': '2.2s', '--delay': `${delay}s` }} cx="60" cy="60" r="56" fill="none" stroke={`url(#${id}g)`} strokeWidth="1.6" />
          <circle className="draw" style={{ '--len': 320, '--dur': '2.2s', '--delay': `${delay + 0.25}s` }} cx="60" cy="60" r="51" fill="none" stroke={`url(#${id}g)`} strokeWidth=".7" />
        </>
      )}
      <g fontFamily="'Great Vibes', cursive" textAnchor="middle" fill={seal ? '#4a2f0c' : `url(#${id}g)`}
        style={seal ? undefined : { opacity: 0, animation: `fadein 1.4s ease ${delay + 1.2}s forwards` }}>
        <text x="33" y="76" fontSize="42">{L1}</text>
        <text x="60" y="73" fontSize="22" opacity=".95">&amp;</text>
        <text x="87" y="76" fontSize="42">{L2}</text>
      </g>
    </svg>
  )
}

import { useEffect, useState } from 'react'
import { m, useMotionValue, useTransform, animate } from 'framer-motion'

const EASE = [0.645, 0.045, 0.355, 1]

/**
 * One physical sheet. It hinges on its left edge (the spine) and turns
 * from right to left with real 3D rotation. Front = right-hand page,
 * back = left-hand page once turned.
 */
function Leaf({ i, count, flipped, front, back, frontIsCover, W, H, left, single, peek, onClick, duration }) {
  const rot = useMotionValue(0)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    const target = flipped ? -180 : peek ? -14 : 0
    if (Math.abs(rot.get() - target) < 0.5) return
    const isTurn = (flipped && rot.get() > -170) || (!flipped && rot.get() < -20)
    if (isTurn) setBusy(true)
    const c = animate(rot, target, {
      duration: isTurn ? duration : 0.5,
      ease: isTurn ? EASE : 'easeOut',
      onComplete: () => setBusy(false),
    })
    return () => c.stop()
  }, [flipped, peek, duration, rot])

  const frontShade = useTransform(rot, [0, -90], [0, 0.55])
  const backShade = useTransform(rot, [-90, -180], [0.55, 0])
  const sheen = useTransform(rot, [0, -45, -90], [0, 0.18, 0])
  const lift = useTransform(rot, [0, -90, -180], [0, -14, 0])   // page lifts off the stack
  const opacity = useTransform(rot, [-150, -180], [1, single ? 0 : 1])

  const z = busy ? 200 : flipped ? i + 1 : count - i + 10

  return (
    <m.div
      className="leaf"
      onClick={onClick}
      style={{ width: W, height: H, left, zIndex: z, rotateY: rot, z: lift, opacity, cursor: onClick ? 'pointer' : 'default' }}
    >
      <div className={`face front ${frontIsCover ? '' : 'gutter-right'}`} style={{ borderRadius: frontIsCover ? 0 : '0 0.3em 0.3em 0' }}>
        {front}
        <m.div className="pointer-events-none absolute inset-0" style={{ background: 'linear-gradient(90deg, rgba(0,0,0,.8), rgba(0,0,0,.2))', opacity: frontShade, zIndex: 40 }} />
        <m.div className="pointer-events-none absolute inset-0" style={{ background: 'linear-gradient(100deg, transparent 30%, #fff 60%, transparent 80%)', opacity: sheen, zIndex: 41 }} />
      </div>
      <div className={`face back ${back ? 'gutter-left' : ''}`} style={{ borderRadius: '0.3em 0 0 0.3em' }}>
        {back || <div className="paper absolute inset-0" />}
        <m.div className="pointer-events-none absolute inset-0" style={{ background: 'linear-gradient(270deg, rgba(0,0,0,.8), rgba(0,0,0,.2))', opacity: backShade, zIndex: 40 }} />
      </div>
    </m.div>
  )
}

/**
 * leaves: [{ front, back }] — leaf 0 is the hard cover.
 * base:   the page that stays on the right after every leaf has turned.
 */
export default function Book({ leaves, base, index, onOpen, mode, W, H, hovering }) {
  const dual = mode === 'dual'
  const open = index > 0
  const count = leaves.length
  const shift = dual && !open ? -W / 2 : 0
  const fontSize = W / 24

  return (
    <div>
      <m.div
        className="relative"
        style={{ width: dual ? W * 2 : W, height: H, fontSize, perspective: Math.max(1800, W * 5), perspectiveOrigin: '50% 40%' }}
        initial={false}
        animate={{ x: shift }}
        transition={{ duration: 1.1, ease: EASE, delay: open ? 0 : 0.6 }}
      >
        {/* floor shadow */}
        <m.div
          className="absolute"
          style={{ left: '50%', bottom: -H * 0.07, height: H * 0.1, translateX: '-50%', borderRadius: '50%', background: 'radial-gradient(ellipse, rgba(0,0,0,.65), transparent 70%)', filter: 'blur(6px)' }}
          animate={{ width: dual ? (open ? W * 2.2 : W * 1.2) : W * 1.1, x: dual && !open ? W / 2 : 0 }}
          transition={{ duration: 1.1, ease: EASE }}
        />

        {/* back board (right half, and left half once opened) */}
        <div className="leather absolute" style={{ left: dual ? W - 2 : -2, top: -6, width: W + 10, height: H + 12, borderRadius: '0.2em 0.6em 0.6em 0.2em', boxShadow: '0 1.2em 2.4em rgba(0,0,0,.6)' }} />
        {dual && (
          <m.div className="leather absolute" style={{ top: -6, height: H + 12, borderRadius: '0.6em 0.2em 0.2em 0.6em', transformOrigin: 'right center' }}
            initial={false}
            animate={{ left: open ? -8 : W, width: open ? W + 10 : 0, opacity: open ? 1 : 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: open ? 0.35 : 0 }} />
        )}

        {/* page block edges */}
        <div className="page-edges-right absolute" style={{ left: dual ? W : 0, top: 2, width: W + 5, height: H - 2, borderRadius: '0 0.3em 0.3em 0' }} />
        {dual && open && (
          <m.div className="page-edges-left absolute" style={{ top: 2, height: H - 2, borderRadius: '0.3em 0 0 0.3em' }}
            initial={{ left: W, width: 0 }} animate={{ left: -5, width: W + 5 }} transition={{ duration: 0.9, ease: EASE, delay: 0.4 }} />
        )}

        {/* final right page */}
        <div className="face gutter-right absolute paper" style={{ left: dual ? W : 0, top: 0, width: W, height: H, backfaceVisibility: 'visible', borderRadius: '0 0.3em 0.3em 0' }}>
          {base}
        </div>

        {leaves.map((l, i) => (
          <Leaf
            key={i}
            i={i}
            count={count}
            flipped={i < index}
            front={l.front}
            back={l.back}
            frontIsCover={i === 0}
            W={W}
            H={H}
            left={dual ? W : 0}
            single={!dual}
            peek={i === 0 && !open && hovering}
            onClick={i === 0 && !open ? onOpen : undefined}
            duration={i === 0 ? 1.6 : 1.1}
          />
        ))}
      </m.div>
    </div>
  )
}

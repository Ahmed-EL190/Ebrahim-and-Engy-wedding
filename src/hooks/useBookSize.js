import { useEffect, useState } from 'react'

const RATIO = 1.38 // page height / width

function measure() {
  const vw = window.innerWidth
  const vh = window.innerHeight
  const dual = vw >= 760 && vw / vh > 0.9
  const reserve = dual ? 150 : 130 // room for the text / controls under the book
  let W = dual ? Math.min(440, (vw - 120) / 2) : Math.min(420, vw - 40)
  let H = W * RATIO
  if (H > vh - reserve) { H = vh - reserve; W = H / RATIO }
  return { mode: dual ? 'dual' : 'single', W: Math.round(W), H: Math.round(H) }
}

export default function useBookSize() {
  const [s, setS] = useState(measure)
  useEffect(() => {
    const on = () => setS(measure())
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])
  return s
}

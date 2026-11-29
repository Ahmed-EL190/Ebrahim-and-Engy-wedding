import { useEffect, useState } from 'react'

const calc = (target) => {
  const diff = Math.max(0, target - Date.now())
  return {
    done: diff === 0,
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

/** Live countdown to an ISO date string (with explicit UTC offset). */
export default function useCountdown(iso) {
  const target = new Date(iso).getTime()
  const [t, setT] = useState(() => calc(target))
  useEffect(() => {
    let id
    const tick = () => {
      setT(calc(target))
      // align ticks to the start of each real second
      id = setTimeout(tick, 1000 - (Date.now() % 1000) + 5)
    }
    tick()
    return () => clearTimeout(id)
  }, [target])
  return t
}

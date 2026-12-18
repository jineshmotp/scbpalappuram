import { useEffect, useRef, useState } from 'react'
import CountUp from './reactbits/CountUp'

/**
 * Shows the real number by default (first render, print, crawlers, reduced motion, slow JS).
 * Only when the number starts below the fold, with motion allowed, does it switch to the
 * React Bits CountUp at the moment it scrolls into view, counting up from 0.
 */
export default function StatNumber({ value, suffix = '', duration = 1.4 }: { value: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [animate, setAnimate] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    // Already on screen or scrolled past: keep the final value, no count-up.
    if (el.getBoundingClientRect().top < window.innerHeight) return
    // Keep the real number in the page until the moment it scrolls into view, then count up.
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        io.disconnect()
        setAnimate(true)
      }
    })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  if (animate) return <CountUp to={value} duration={duration} suffix={suffix} separator="," />
  return (
    <span ref={ref} style={{ fontVariantNumeric: 'tabular-nums' }}>
      {value.toLocaleString('en-IN')}
      {suffix}
    </span>
  )
}

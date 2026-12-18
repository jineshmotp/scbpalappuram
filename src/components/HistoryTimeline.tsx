import { useEffect, useRef, useState } from 'react'
import { Ml } from './bits'
import Icon from './Icon'
import { gsap, MOTION_OK, useGSAP } from '../lib/gsap'

type Milestone = { year: string; title: string; ml: string; text: string }

const STEP_MS = 5200
// Road drawing space: the road winds left to right through every milestone, high and low in turn.
const W = 1000
const H = 210
const nodeX = (i: number, n: number) => 50 + (n > 1 ? (i * 900) / (n - 1) : 450)
const nodeY = (i: number) => (i % 2 ? 150 : 70)
const segment = (i: number, n: number) => {
  const [x0, y0, x1, y1] = [nodeX(i, n), nodeY(i), nodeX(i + 1, n), nodeY(i + 1)]
  const mx = (x0 + x1) / 2
  return `M${x0} ${y0} C${mx} ${y0} ${mx} ${y1} ${x1} ${y1}`
}

/**
 * History roadmap. A road winds through the years; while it is on screen a gold light travels along it from one
 * year to the next, paving the road behind it in maroon, and the story panel below follows. It loops back to the
 * start after "Today". Hover, focus or a click pauses it; arrow keys and the year buttons move by hand. With
 * reduced motion nothing moves on its own.
 */
export default function HistoryTimeline({ items }: { items: readonly Milestone[] }) {
  const root = useRef<HTMLDivElement>(null)
  const scroller = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [hold, setHold] = useState(false)
  const [inView, setInView] = useState(false)
  const [motionOk] = useState(() => typeof window !== 'undefined' && window.matchMedia(MOTION_OK).matches)
  const n = items.length
  const segs = useRef<(SVGPathElement | null)[]>([])
  const traveller = useRef<HTMLSpanElement>(null)
  const tween = useRef<gsap.core.Tween | null>(null)
  const playing = motionOk && !hold && inView

  useEffect(() => {
    const el = root.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // One journey per milestone: the light runs along the next stretch of road, paving it, then the next year opens.
  useEffect(() => {
    const move = (x: number, y: number) => {
      const t = traveller.current
      if (!t) return
      t.style.left = `${(x / W) * 100}%`
      t.style.top = `${(y / H) * 100}%`
    }
    segs.current.forEach((p, i) => p && (p.style.strokeDashoffset = i < active ? '0' : '1'))
    move(nodeX(active, n), nodeY(active))
    if (!motionOk) return
    const p = segs.current[active]
    const len = p ? p.getTotalLength() : 0
    const proxy = { t: 0 }
    const tw = gsap.to(proxy, {
      t: 1,
      duration: STEP_MS / 1000,
      ease: 'power1.inOut',
      paused: true,
      onUpdate: () => {
        if (!p) return
        p.style.strokeDashoffset = String(1 - proxy.t)
        const pt = p.getPointAtLength(proxy.t * len)
        move(pt.x, pt.y)
      },
      onComplete: () => setActive((i) => (i + 1) % n),
    })
    tween.current = tw
    return () => {
      tw.kill()
    }
  }, [active, n, motionOk])

  useEffect(() => {
    const tw = tween.current
    if (!tw) return
    if (playing) tw.play()
    else tw.pause()
  }, [playing, active])

  // Keep the active year in view on narrow screens, without moving the page itself
  useEffect(() => {
    const sc = scroller.current
    const btn = sc?.querySelectorAll<HTMLElement>('.rm__stop')[active]
    if (!sc || !btn || sc.scrollWidth <= sc.clientWidth) return
    sc.scrollTo({ left: btn.offsetLeft - sc.clientWidth / 2 + btn.offsetWidth / 2, behavior: motionOk ? 'smooth' : 'auto' })
  }, [active, motionOk])

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        gsap
          .timeline()
          .from('.htl__big', { yPercent: 55, autoAlpha: 0, clipPath: 'inset(0 0 100% 0)', duration: 0.8, ease: 'power4.out', clearProps: 'clipPath' })
          .from('.htl__detail > *', { y: 16, autoAlpha: 0, duration: 0.6, ease: 'power3.out', stagger: 0.07 }, 0.12)
      })
      return () => mm.revert()
    },
    { scope: root, dependencies: [active] },
  )

  const go = (i: number) => setActive(((i % n) + n) % n)
  const m = items[active]

  return (
    <div
      ref={root}
      className={`htl${playing ? ' is-playing' : ''}`}
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setHold(false)
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault()
          go(active + 1)
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault()
          go(active - 1)
        }
      }}
    >
      <div ref={scroller} className="htl__scroller">
        <div className="rm" style={{ aspectRatio: `${W} / ${H}` }}>
          <svg className="rm__svg" viewBox={`0 0 ${W} ${H}`} aria-hidden="true" focusable="false">
            <path className="rm__road" d={items.slice(0, -1).map((_, i) => segment(i, n)).join(' ')} />
            {items.slice(0, -1).map((_, i) => (
              <path
                key={i}
                ref={(el) => {
                  segs.current[i] = el
                }}
                className="rm__paved"
                d={segment(i, n)}
                pathLength={1}
              />
            ))}
            <path className="rm__lane" d={items.slice(0, -1).map((_, i) => segment(i, n)).join(' ')} />
          </svg>
          {items.map((t, i) => (
            <button
              key={t.year}
              type="button"
              className={`rm__stop${nodeY(i) > H / 2 ? ' rm__stop--low' : ''}${i === active ? ' is-active' : ''}${i < active ? ' is-past' : ''}`}
              style={{ left: `${(nodeX(i, n) / W) * 100}%`, top: `${(nodeY(i) / H) * 100}%` }}
              aria-current={i === active ? 'step' : undefined}
              aria-controls="htl-panel"
              onClick={() => go(i)}
            >
              <span className="rm__dot" aria-hidden="true" />
              <span className="rm__year">{t.year}</span>
              <span className="sr-only">{t.title}</span>
            </button>
          ))}
          <span ref={traveller} className="rm__light" aria-hidden="true" />
        </div>
      </div>

      <div id="htl-panel" className="htl__panel">
        <p className="htl__big" aria-hidden="true">
          {m.year}
        </p>
        <div className="htl__detail">
          <p className="htl__count">
            {String(active + 1).padStart(2, '0')} <span>/ {String(n).padStart(2, '0')}</span>
          </p>
          <h3 className="htl__title">
            <span className="sr-only">{m.year}: </span>
            {m.title}
          </h3>
          <Ml as="p" className="htl__ml">
            {m.ml}
          </Ml>
          <p className="htl__text">{m.text}</p>
          <div className="htl__nav">
            <button type="button" className="htl__btn htl__btn--prev" onClick={() => go(active - 1)} aria-label="Previous year">
              <Icon name="arrow" size={18} />
            </button>
            <button type="button" className="htl__btn" onClick={() => go(active + 1)} aria-label="Next year">
              <Icon name="arrow" size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

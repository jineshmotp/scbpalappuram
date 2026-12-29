import { useEffect, useRef, useState } from 'react'
import { QUICK } from '../lib/chatbot'
import Icon from './Icon'

/** One row of common questions. Scrolls by touch, mouse drag, mouse wheel or the arrows, which show only when there is more that way. */
export default function ChatChips({ onAsk }: { onAsk: (q: string) => void }) {
  const row = useRef<HTMLDivElement>(null)
  const drag = useRef({ on: false, moved: false, x: 0, left: 0 })
  const [more, setMore] = useState({ left: false, right: false })

  useEffect(() => {
    const el = row.current
    if (!el) return
    const update = () => {
      const left = el.scrollLeft > 2
      const right = el.scrollLeft + el.clientWidth < el.scrollWidth - 2
      setMore((m) => (m.left === left && m.right === right ? m : { left, right }))
    }
    // not React's onWheel: that one is passive and cannot stop the page behind from scrolling
    const wheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX) || el.scrollWidth <= el.clientWidth) return
      e.preventDefault()
      el.scrollLeft += e.deltaY
    }
    const move = (e: PointerEvent) => {
      const d = drag.current
      if (!d.on) return
      if (Math.abs(e.clientX - d.x) > 5) d.moved = true
      if (d.moved) el.scrollLeft = d.left - (e.clientX - d.x)
    }
    const up = () => {
      drag.current.on = false
    }
    const ro = new ResizeObserver(update)
    ro.observe(el)
    el.addEventListener('scroll', update, { passive: true })
    el.addEventListener('wheel', wheel, { passive: false })
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', up)
    return () => {
      ro.disconnect()
      el.removeEventListener('scroll', update)
      el.removeEventListener('wheel', wheel)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', up)
    }
  }, [])

  const step = (dir: 1 | -1) => {
    const el = row.current
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el?.scrollBy({ left: dir * el.clientWidth * 0.7, behavior: calm ? 'auto' : 'smooth' })
  }

  return (
    <div className={`chat__chips-wrap${more.left ? ' has-left' : ''}${more.right ? ' has-right' : ''}`}>
      <div
        ref={row}
        className="chat__chips"
        role="group"
        aria-label="Common questions"
        onPointerDown={(e) => {
          drag.current = { on: e.pointerType === 'mouse' && e.button === 0, moved: false, x: e.clientX, left: e.currentTarget.scrollLeft }
        }}
        onClickCapture={(e) => {
          // the end of a drag is not a press on the chip under the mouse
          if (drag.current.moved) e.stopPropagation()
          drag.current.moved = false
        }}
      >
        {QUICK.map((c) => (
          <button key={c.ask} type="button" onClick={() => onAsk(c.ask)}>
            {c.label}
          </button>
        ))}
      </div>
      {/* For the mouse only: the keyboard reaches every chip with Tab, and the row follows */}
      <button type="button" className="chat__chips-go chat__chips-go--left" tabIndex={-1} aria-hidden="true" onClick={() => step(-1)}>
        <Icon name="arrow" size={16} />
      </button>
      <button type="button" className="chat__chips-go chat__chips-go--right" tabIndex={-1} aria-hidden="true" onClick={() => step(1)}>
        <Icon name="arrow" size={16} />
      </button>
    </div>
  )
}

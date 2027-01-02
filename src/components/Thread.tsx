import { useRef, type ReactNode } from 'react'
import { gsap, MOTION_OK, useGSAP } from '../lib/gsap'
import Icon from './Icon'

/** The light scroll story (News, Contact): a gold line beside the content, drawn by scrolling, led by a light or a pin. */
export default function Thread({ lead, children }: { lead: 'light' | 'pin'; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        gsap
          .timeline({ defaults: { ease: 'none', duration: 1 }, scrollTrigger: { trigger: root.current, start: 'top 75%', end: 'bottom 85%', scrub: 0.4 } })
          .fromTo('.thread__line', { scaleY: 0 }, { scaleY: 1 }, 0)
          .fromTo('.thread__lead', { y: 0, yPercent: 0 }, { y: 0, yPercent: 100 }, 0)
      })
      return () => mm.revert()
    },
    { scope: root },
  )
  return (
    <div ref={root} className="thread">
      <div className="thread__rail" aria-hidden="true">
        <span className="thread__line" />
        <span className="thread__lead">
          <span className={`thread__mark thread__mark--${lead}`}>{lead === 'pin' && <Icon name="pin" size={18} />}</span>
        </span>
      </div>
      {children}
    </div>
  )
}

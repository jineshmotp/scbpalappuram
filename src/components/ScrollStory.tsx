import { useRef, useState, type ReactNode } from 'react'
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from '../lib/gsap'
import { trackHeader } from '../lib/useStoryScroll'
import { Ml } from './bits'
import { Link } from './PageLink'

export type StoryStep = {
  /** Where the step begins on the story's timeline, 0 to 100. */
  at: number
  title: ReactNode
  ml?: string
  body: ReactNode
  /** Makes /page#anchor open the page at this step. */
  anchor?: string
}
export type StoryView = { wide: boolean; tall: boolean }
type Select = (selector: string) => Element[]
/** Builds the paused 0–100 timeline that moves the picture; `draw` runs on every frame with the position. */
export type StoryBuild = (q: Select, view: StoryView, root: HTMLElement) => { tl: gsap.core.Timeline; draw?: (t: number) => void }

type Props = {
  id: string
  title: string
  ml: string
  steps: StoryStep[]
  /** An svg.st-scene (1440 x 810, road at y = 690), and anything that floats above it. */
  scene: ReactNode
  build: StoryBuild
  /** Length of the scroll, in screen heights. */
  screens: number
  /** The moment shown when motion is off, 0 to 100. */
  still: number
  skip: { to: string; label: string }
  /** The part of the scene phones show. */
  phoneBox?: string
}

/**
 * A story told by scrolling. The picture stays on screen while the page scrolls past, one object carries the
 * visitor from step to step, and scrolling up plays it back. With reduced motion it is a still picture and a list.
 */
export default function ScrollStory({ id, title, ml, steps, scene, build, screens, still, skip, phoneBox = '676 196 640 580' }: Props) {
  const root = useRef<HTMLElement>(null)
  const trigger = useRef<ScrollTrigger | null>(null)
  const [step, setStep] = useState(0)
  // well into the step, so its picture is already in view
  const shownAt = (i: number) => steps[i].at + ((steps[i + 1]?.at ?? 100) - steps[i].at) * 0.72

  useGSAP(
    () => {
      const el = root.current!
      const q = gsap.utils.selector(el) as Select
      const mm = gsap.matchMedia()
      mm.add({ all: 'all', wide: '(min-width: 1100px)', tall: '(min-height: 700px)', motion: MOTION_OK }, (ctx) => {
        const { wide, tall, motion } = ctx.conditions as Record<'wide' | 'tall' | 'motion', boolean>
        // phones see only the middle of the scene, large; wide screens all of it, with the words over the sky
        const svg = q('.st-scene')[0]
        svg.setAttribute('viewBox', wide ? '0 0 1440 810' : phoneBox)
        svg.setAttribute('preserveAspectRatio', wide ? 'xMidYMax slice' : 'xMidYMax meet')
        const { tl, draw } = build(q, { wide, tall }, el)
        if (!motion) {
          tl.progress(still / 100)
          draw?.(still)
          return
        }
        const untrack = trackHeader(el)
        let now = -1
        tl.eventCallback('onUpdate', () => {
          const t = tl.progress() * 100
          draw?.(t)
          const next = Math.max(steps.findLastIndex((s) => t >= s.at), 0)
          if (next !== now) {
            now = next
            setStep(next)
          }
          el.style.setProperty('--story', String(tl.progress()))
        })
        draw?.(0)
        trigger.current = ScrollTrigger.create({
          trigger: el,
          start: 'top 55%',
          end: 'bottom bottom',
          scrub: 0.5,
          animation: tl,
          onToggle: (self) => el.classList.toggle('is-playing', self.isActive),
        })
        return () => {
          untrack()
          trigger.current = null
          el.classList.remove('is-playing')
        }
      })
      return () => mm.revert()
    },
    { scope: root },
  )

  const goTo = (i: number) => {
    const st = trigger.current
    if (st) window.scrollTo({ top: st.start + ((st.end - st.start) * shownAt(i)) / 100, behavior: 'smooth' })
  }

  return (
    <section ref={root} className="story" aria-labelledby={id} style={{ '--screens': screens } as React.CSSProperties}>
      {steps.map(
        (s, i) =>
          s.anchor && (
            // where the page stands when this step is on screen (the story starts at 55% of the screen; 96px is the scroll padding)
            <span key={s.anchor} id={s.anchor} className="story__anchor" style={{ top: `calc(96px - 55vh + ${((screens * 100 - 45) * shownAt(i)) / 100}vh)` }} />
          ),
      )}
      <div className="story__view">
        {scene}
        <div className="container story__words">
          <h2 className="story__h" id={id}>
            {title} <Ml className="h2__ml">{ml}</Ml>
          </h2>
          <ol className="story__steps">
            {steps.map((s, i) => (
              <li key={s.at} className={i === step ? 'is-on' : i < step ? 'is-done' : undefined} aria-current={i === step ? 'step' : undefined}>
                <h3>
                  <button type="button" onClick={() => goTo(i)}>
                    {s.title} {s.ml && <Ml>{s.ml}</Ml>}
                  </button>
                </h3>
                <div className="story__text">
                  <div>{s.body}</div>
                </div>
              </li>
            ))}
          </ol>
          <Link className="story__skip" to={skip.to}>
            {skip.label}
          </Link>
        </div>
      </div>
    </section>
  )
}

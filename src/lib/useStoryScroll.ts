import { useRef, type RefObject } from 'react'
import { gsap, ScrollTrigger, useGSAP } from './gsap'

/** Scroll stories run only with motion allowed and enough height for the picture (same query in global.css). */
export const STORY_OK = '(prefers-reduced-motion: no-preference) and (min-height: 600px)'

/** Keeps --story-top on `el` equal to the header's height, where the story's view sticks. Returns the cleanup. */
export function trackHeader(el: HTMLElement) {
  const head = document.querySelector('.site-header')
  const size = () => el.style.setProperty('--story-top', `${head?.getBoundingClientRect().height ?? 0}px`)
  size()
  ScrollTrigger.addEventListener('refreshInit', size)
  return () => ScrollTrigger.removeEventListener('refreshInit', size)
}

const ease = gsap.parseEase('sine.inOut')

/**
 * Scrolls through `n` stops of the .story-hold section that `root` is or stands in: rest at a stop, travel, rest at the next.
 * `onMove` gets the position in stops (1.5 = half way from the second to the third).
 * `goTo` scrolls the page to a stop, and answers false when the story is off (reduced motion, low screens).
 */
export function useStoryScroll(root: RefObject<HTMLElement | null>, n: number, onMove: (t: number) => void) {
  const trigger = useRef<ScrollTrigger | null>(null)
  useGSAP(
    () => {
      const el = root.current?.closest<HTMLElement>('.story-hold')
      if (!el || n < 1) return
      const mm = gsap.matchMedia()
      mm.add(STORY_OK, () => {
        const untrack = trackHeader(el)
        const pos = { u: 0 }
        const move = () => {
          const i = Math.min(Math.floor(pos.u / 2), n - 1)
          onMove(Math.min(i + ease(Math.max(pos.u - 2 * i - 1, 0)), n - 1))
        }
        const tween = gsap.to(pos, { u: 2 * n - 1, ease: 'none', paused: true, onUpdate: move })
        trigger.current = ScrollTrigger.create({
          trigger: el,
          start: () => `top ${el.style.getPropertyValue('--story-top')}`,
          end: 'bottom bottom',
          scrub: 0.4,
          animation: tween,
          onToggle: (self) => el.classList.toggle('is-playing', self.isActive),
        })
        move()
        return () => {
          untrack()
          el.classList.remove('is-playing')
          trigger.current = null
        }
      })
      return () => mm.revert()
    },
    { scope: root, dependencies: [n], revertOnUpdate: true },
  )
  return (i: number) => {
    const st = trigger.current
    if (!st) return false
    window.scrollTo({ top: st.start + ((st.end - st.start) * (2 * i + 0.5)) / (2 * n - 1), behavior: 'smooth' })
    return true
  }
}

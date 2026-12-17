import { gsap } from './gsap'

/** Mouse-over tilt: each card leans toward the pointer and settles back on leave. Returns a cleanup. */
export function addTilt(cards: HTMLElement[], max = 10) {
  const offs = cards.map((card) => {
    gsap.set(card, { transformPerspective: 800 })
    const rx = gsap.quickTo(card, 'rotationX', { duration: 0.5, ease: 'power3.out' })
    const ry = gsap.quickTo(card, 'rotationY', { duration: 0.5, ease: 'power3.out' })
    const move = (e: PointerEvent) => {
      const r = card.getBoundingClientRect()
      ry(((e.clientX - r.left) / r.width - 0.5) * max)
      rx(-((e.clientY - r.top) / r.height - 0.5) * max)
    }
    const leave = () => {
      rx(0)
      ry(0)
    }
    card.addEventListener('pointermove', move)
    card.addEventListener('pointerleave', leave)
    return () => {
      card.removeEventListener('pointermove', move)
      card.removeEventListener('pointerleave', leave)
    }
  })
  return () => offs.forEach((off) => off())
}

export const FINE_POINTER = '(hover: hover) and (pointer: fine)'

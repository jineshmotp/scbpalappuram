import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from './gsap'
import { addTilt, FINE_POINTER } from './tilt'

/**
 * Site-wide scroll choreography (GSAP + ScrollTrigger), called once per page.
 * Kept deliberately small so it reads premium, not busy:
 *  1. section headings rise out of a soft mask,
 *  2. cards and list items arrive in a short stagger, batched per row,
 *  3. photos open with a clip wipe and settle from a slight zoom,
 *  4. gold rules on the stats draw in.
 * Everything is skipped under prefers-reduced-motion (final state shows at once).
 */
const HEADINGS = '#main .h2, #main .row-head .h2, #main .section-lead'
const ITEMS = [
  '.quick__item',
  '.fact',
  '.news-card',
  '.service',
  '.board__card',
  '.achieve__item',
  '.ev-info__card',
  '.steps > li',
  '.contact__card', '.cinfo__card', '.cinfo__branches',
  '.ledger',
  '.branches-glare',
  '.more-card',
  '.scheme',
  '.calc',
  '.rates__lead',
  '.rates__table-wrap',
  '.rates-home__list li',
  '.dir-card',
  '.welfare__card',
  '.care li',
  '.charge__way',
]
  .map((s) => `#main ${s}`)
  .join(', ')
/** Cards that lean toward the mouse pointer on hover (site-wide; big panels like the calculator are left out). */
const TILT = ['.service', '.board__card', '.achieve__item', '.ev-info__card', '.steps > li', '.contact__card', '.more-card', '.news-card']
  .map((s) => `#main ${s}`)
  .join(', ')
const PHOTOS = '#main figure:not(.news-card__media):not(.scheme__media) img'

export function useScrollReveal() {
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(MOTION_OK, () => {
      gsap.utils.toArray<HTMLElement>(HEADINGS).forEach((el) => {
        gsap.from(el, {
          y: 34,
          autoAlpha: 0,
          clipPath: 'inset(0 0 100% 0)',
          duration: 1,
          ease: 'power4.out',
          clearProps: 'clipPath',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        })
      })

      // cards flip up into place from a slight 3D angle, a row at a time
      gsap.set(ITEMS, { autoAlpha: 0, y: 56, rotationX: -22, scale: 0.96, transformPerspective: 900, transformOrigin: '50% 0%' })
      ScrollTrigger.batch(ITEMS, {
        start: 'top 90%',
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            autoAlpha: 1,
            y: 0,
            rotationX: 0,
            scale: 1,
            duration: 1,
            ease: 'power3.out',
            stagger: 0.1,
            overwrite: true,
          }),
      })

      gsap.utils.toArray<HTMLElement>(PHOTOS).forEach((img) => {
        gsap
          .timeline({ scrollTrigger: { trigger: img, start: 'top 85%', once: true } })
          .from(img, { clipPath: 'inset(0 100% 0 0 round 18px)', duration: 1.2, ease: 'expo.inOut' })
          .from(img, { scale: 1.18, duration: 1.6, ease: 'power3.out' }, 0)
      })

      // the year's figures: each number rises out of its ledger line, the lead figure first
      const nums = gsap.utils.toArray<HTMLElement>('#main .year-nums__item')
      if (nums.length) {
        gsap
          .timeline({ scrollTrigger: { trigger: '#main .year-nums__grid', start: 'top 82%', once: true } })
          .from('#main .year-nums__grid', { borderTopColor: 'rgba(198,154,69,0)', duration: 0.6 })
          .from(
            nums.map((n) => n.querySelector('dd')),
            { yPercent: 70, autoAlpha: 0, clipPath: 'inset(0 0 100% 0)', duration: 0.9, ease: 'power4.out', stagger: 0.09, clearProps: 'clipPath' },
            0.1,
          )
          .from(nums.map((n) => [n.querySelector('dt'), n.querySelector('p')]).flat(), { autoAlpha: 0, duration: 0.6, stagger: 0.05 }, 0.35)
      }

      gsap.from('#main .fact', {
        '--rule': 0,
        duration: 1.1,
        ease: 'power2.out',
        stagger: 0.12,
        scrollTrigger: { trigger: '#main .facts', start: 'top 85%', once: true },
      })
    })
    mm.add(`${MOTION_OK} and ${FINE_POINTER}`, () => addTilt(gsap.utils.toArray<HTMLElement>(TILT), 6))
    return () => mm.revert()
  }, [])
}

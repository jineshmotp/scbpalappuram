import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Link } from '../components/PageLink'
import ContactBand from '../components/ContactBand'
import Icon from '../components/Icon'
import OpenBadge from '../components/OpenBadge'
import { PageHead } from '../components/Layout'
import { Ml } from '../components/bits'
import { BANK, BRANCHES, openState, telHref } from '../data/site'
import { gsap, MOTION_OK, useGSAP } from '../lib/gsap'
import { useStoryScroll } from '../lib/useStoryScroll'
import { useScrollReveal } from '../lib/useScrollReveal'
import type { Travel } from '../components/BranchLeaflet'

const BranchLeaflet = lazy(() => import('../components/BranchLeaflet'))

const short = (name: string) => name.replace(/ \(.*\)$/, '')
// The head office is on the map under the bank's own name; the other branches by their place.
const mapQuery = (i: number) =>
  i === 0 ? `${BANK.nameEn}, Palappuram, Palakkad, Kerala` : `${BRANCHES[i].address}, Ottapalam, Palakkad, Kerala`
// Directions go to the building where it is known on the map, otherwise to the place.
const mapsLink = (i: number) =>
  BRANCHES[i].geoExact
    ? `https://www.google.com/maps/dir/?api=1&destination=${BRANCHES[i].geo.join(',')}`
    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery(i))}`

type Filter = 'all' | 'open'

/**
 * Branch locator: a row of branch cards above a large map. Picking a card moves the map to that branch.
 * Scrolling takes the bank's pin over the map from branch to branch, opening each card as it lands; a click or a
 * swipe of the cards (a sideways carousel on phones) scrolls to that branch.
 * With reduced motion or on a low screen the section does not stick, and picking a card just moves the map.
 * "Open now" narrows the cards to branches open at this moment.
 */
export default function Branches() {
  useScrollReveal()
  const stage = useRef<HTMLElement>(null)
  const root = useRef<HTMLDivElement>(null)
  const travel = useRef<Travel | null>(null)
  const swiping = useRef(false)
  const track = useRef<HTMLOListElement>(null)
  const [active, setActive] = useState(0)
  const [filter, setFilter] = useState<Filter>('all')
  const shown = BRANCHES.map((b, i) => ({ b, i })).filter(({ b }) => filter === 'all' || (b.hours && openState(b.hours).open))

  const centre = (i: number, behavior: ScrollBehavior) => {
    const el = track.current
    const card = el?.querySelector<HTMLElement>(`[data-index="${i}"]`)
    if (el && card && el.scrollWidth > el.clientWidth) {
      el.scrollTo({ left: card.offsetLeft - (el.clientWidth - card.offsetWidth) / 2, behavior })
    }
  }

  // the pin's place on its trip, kept for when the map arrives after the page
  const place = useRef<Parameters<Travel>>([0, 0, 0])
  const last = useRef(0)
  const jump = useStoryScroll(stage, shown.length, (t) => {
    const from = Math.floor(t)
    place.current = [shown[from].i, shown[Math.min(from + 1, shown.length - 1)].i, t - from]
    travel.current?.(...place.current)
    const now = shown[Math.round(t)].i
    if (now === last.current) return
    last.current = now
    setActive(now)
    if (!swiping.current) centre(now, 'smooth')
  })

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        gsap
          .timeline({ scrollTrigger: { trigger: root.current, start: 'top 85%', once: true } })
          .from('.loc__card', { autoAlpha: 0, y: 24, duration: 0.55, ease: 'power3.out', stagger: 0.08, clearProps: 'transform' })
          .from('.loc__map', { autoAlpha: 0, y: 30, duration: 0.8, ease: 'power3.out', clearProps: 'transform' }, 0.25)
      })
      return () => mm.revert()
    },
    { scope: root },
  )

  const pickRef = useRef<(i: number) => void>(() => {})

  // Swiping the carousel (when it scrolls): the card nearest the middle becomes the map's branch,
  // once the swipe settles so the map does not run to every card passed on the way.
  useEffect(() => {
    const el = track.current
    if (!el) return
    let timer = 0
    const onTouch = () => {
      swiping.current = true
    }
    const onScroll = () => {
      if (!swiping.current) return
      window.clearTimeout(timer)
      timer = window.setTimeout(() => {
        if (el.scrollWidth <= el.clientWidth) return
        const mid = el.getBoundingClientRect().left + el.clientWidth / 2
        let best: HTMLElement | null = null
        let dist = Infinity
        el.querySelectorAll<HTMLElement>('.loc__card').forEach((c) => {
          const r = c.getBoundingClientRect()
          const d = Math.abs(r.left + r.width / 2 - mid)
          if (d < dist) {
            dist = d
            best = c
          }
        })
        const i = Number((best as HTMLElement | null)?.dataset.index)
        if (!Number.isNaN(i)) pickRef.current(i)
        swiping.current = false
      }, 180)
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    el.addEventListener('touchstart', onTouch, { passive: true })
    el.addEventListener('wheel', onTouch, { passive: true })
    return () => {
      el.removeEventListener('scroll', onScroll)
      el.removeEventListener('touchstart', onTouch)
      el.removeEventListener('wheel', onTouch)
      window.clearTimeout(timer)
    }
  }, [])

  // Picking a card by tap, swipe or keyboard, or a pin on the map.
  const pick = (i: number) => {
    const stop = shown.findIndex((s) => s.i === i)
    if (stop >= 0 && jump(stop)) return
    setActive(i)
    centre(i, window.matchMedia(MOTION_OK).matches ? 'smooth' : 'auto')
  }
  useEffect(() => {
    pickRef.current = pick
  })

  const b = BRANCHES[active]

  return (
    <>
      <PageHead
        ml="ഞങ്ങളുടെ ശാഖകൾ"
        en="Our branches"
        lead={
          <p>
            {BANK.branches} branches, open from 8 AM to 8 PM between them. The 19th Mile evening branch is open until 8 PM. Sunday hours and holidays: please call to confirm.
          </p>
        }
      />
      <section ref={stage} className="section loc-section story-hold" style={{ '--screens': 4 } as React.CSSProperties}>
        <div ref={root} className="container loc">
          <div className="loc__bar">
            <p className="loc__count">
              <strong>{shown.length}</strong> {shown.length === 1 ? 'branch' : 'branches'}
              <span className="loc__hint"> · swipe to see each on the map</span>
            </p>
            <div className="loc__filter" role="group" aria-label="Show branches">
              {(['all', 'open'] as Filter[]).map((f) => (
                <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}>
                  {f === 'all' ? 'All' : 'Open now'}
                </button>
              ))}
            </div>
          </div>

          {shown.length === 0 ? (
            <p className="loc__empty">
              No branch is open right now. Weekday hours start at 8 AM; the 19th Mile evening branch is open until 8 PM.{' '}
              <button type="button" onClick={() => setFilter('all')}>
                Show all branches
              </button>
            </p>
          ) : (
            <ol ref={track} className="loc__track">
              {shown.map(({ b: br, i }) => {
                const on = i === active
                return (
                  <li key={br.name} data-index={i} className={`loc__card${on ? ' is-active' : ''}`}>
                    <button type="button" className="loc__head" aria-pressed={on} onClick={() => pick(i)}>
                      <span className="loc__pin" aria-hidden="true">
                        <Icon name="pin" size={18} />
                      </span>
                      <span className="loc__names">
                        <span className="loc__name">{short(br.name)}</span>
                        {br.nameMl && <Ml className="loc__ml">{br.nameMl.replace(/ \(.*\)$/, '')}</Ml>}
                      </span>
                      <span className="sr-only">: show on the map</span>
                    </button>
                    <div className="loc__meta">
                      {i === 0 && <span className="loc__tag">Head office</span>}
                      {br.hours && <OpenBadge hours={br.hours} />}
                    </div>
                    <div className="loc__detail">
                    {br.hoursText && (
                      <dl className="loc__hours">
                        {br.hoursText.split(' · ').map((part) => {
                          const sat = part.startsWith('Saturday')
                          return (
                            <div key={part}>
                              <dt>{sat ? 'Sat' : 'Mon – Fri'}</dt>
                              <dd>{sat ? part.replace(/^Saturday\s*/, '') : part}</dd>
                            </div>
                          )
                        })}
                      </dl>
                    )}
                    {(br.phone || br.mobile) && (
                      <p className="loc__phones">
                        {br.phone && <a href={telHref(br.phone)}>{br.phone}</a>}
                        {br.mobile && <a href={telHref(br.mobile)}>{br.mobile}</a>}
                      </p>
                    )}
                    {br.name === 'Lakkidi' && (
                      <p className="loc__note">
                        <Icon name="bolt" size={15} /> <Link to="/ev-charging">EV station</Link> behind the branch
                      </p>
                    )}
                    <a className="loc__go" href={mapsLink(i)} target="_blank" rel="noopener noreferrer">
                      Directions <Icon name="arrow" size={15} />
                      <span className="sr-only"> to {short(br.name)} (opens in a new tab)</span>
                    </a>
                    </div>
                  </li>
                )
              })}
            </ol>
          )}

          <div className="loc__map">
            <p className="loc__map-label" aria-hidden="true">
              <Icon name="pin" size={15} /> {short(b.name)}
            </p>
            <Suspense fallback={null}>
              <BranchLeaflet active={active} onPick={pick} travelRef={travel} placeRef={place} />
            </Suspense>
          </div>
        </div>
      </section>
      <ContactBand />
    </>
  )
}

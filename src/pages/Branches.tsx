import { Link } from 'react-router'
import ContactBand from '../components/ContactBand'
import Icon from '../components/Icon'
import OpenBadge from '../components/OpenBadge'
import { PageHead } from '../components/Layout'
import { Ml, Placeholder } from '../components/bits'
import { BANK, BRANCHES, telHref } from '../data/site'
import { useRef } from 'react'
import { gsap, MOTION_OK, useGSAP } from '../lib/gsap'
import { addTilt, FINE_POINTER } from '../lib/tilt'
import { useScrollReveal } from '../lib/useScrollReveal'

const mapsLink = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`

export default function Branches() {
  useScrollReveal()
  const list = useRef<HTMLOListElement>(null)
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add({ motion: MOTION_OK, wide: '(min-width: 900px)' }, (ctx) => {
        // sideways slide only where there is room; on phones a sideways offset would widen the page
        const side = ctx.conditions?.wide ? 50 : 0
        if (!ctx.conditions?.motion) return
        gsap.utils.toArray<HTMLElement>('.branch').forEach((card, i) => {
          // cards slide in from alternating sides; the number spins in, then each detail line follows
          gsap
            .timeline({ scrollTrigger: { trigger: card, start: 'top 86%', once: true } })
            .from(card, { autoAlpha: 0, x: i === 0 ? 0 : i % 2 ? -side : side, y: 40, duration: 0.8, ease: 'power3.out' })
            .from(card.querySelector('.branch__no'), { scale: 0, rotate: -180, duration: 0.7, ease: 'back.out(2)' }, 0.2)
            .from(card.querySelectorAll('.branch__top, .branch__line, .branch__hours, .branch__actions'), { autoAlpha: 0, x: -16, duration: 0.45, stagger: 0.07 }, 0.3)
        })
      })
      mm.add(`${MOTION_OK} and ${FINE_POINTER}`, () => addTilt(gsap.utils.toArray<HTMLElement>('.branch'), 4))
      return () => mm.revert()
    },
    { scope: list },
  )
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
      <section className="section">
        <div className="container">
          <ol ref={list} className="branches">
            {BRANCHES.map((b, i) => (
              <li key={i} className={`branch ${b.placeholder ? 'is-placeholder' : ''}`}>
                <span className="branch__no" aria-hidden="true">
                  {i + 1}
                </span>
                <div className="branch__body">
                  {i === 0 && (
                    <span className="branch__tag">
                      Head office <Ml>ഹെഡ് ഓഫീസ്</Ml>
                    </span>
                  )}
                  <div className="branch__top">
                    <h2 className="branch__name">
                      {b.name} {b.nameMl && <Ml className="branch__ml">{b.nameMl}</Ml>}
                    </h2>
                    {b.hours && <OpenBadge hours={b.hours} />}
                  </div>
                  {b.placeholder ? (
                    <Placeholder>{b.address}</Placeholder>
                  ) : (
                    <p className="branch__line">
                      <Icon name="pin" size={18} />
                      <span>
                        {b.address}
                        {i > 0 && !import.meta.env.PROD && (
                          <>
                            {', '}
                            <Placeholder inline>Full address</Placeholder>
                          </>
                        )}
                      </span>
                    </p>
                  )}
                  {(b.phone || b.mobile) && (
                    <p className="branch__line branch__phones">
                      <Icon name="phone" size={18} />
                      <span>
                        {b.phone && <a href={telHref(b.phone)}>{b.phone}</a>}
                        {b.phone && b.mobile && ' · '}
                        {b.mobile && <a href={telHref(b.mobile)}>{b.mobile}</a>}
                      </span>
                    </p>
                  )}
                  {b.hoursText ? (
                    <dl className="branch__hours">
                      {b.hoursText.split(' · ').map((part, k) => {
                        const sat = part.startsWith('Saturday')
                        return (
                          <div key={k}>
                            <dt>
                              <Icon name="clock" size={16} /> {sat ? 'Saturday' : 'Mon – Fri'}
                            </dt>
                            <dd>{sat ? part.replace(/^Saturday\s*/, '') : part}</dd>
                          </div>
                        )
                      })}
                    </dl>
                  ) : (
                    <p className="branch__line">
                      <Icon name="clock" size={18} /> <Placeholder inline>Working hours</Placeholder>
                    </p>
                  )}
                  {b.name === 'Lakkidi' && (
                    <p className="branch__line">
                      <Icon name="bolt" size={18} />
                      <span>
                        The bank’s <Link to="/ev-charging">EV charging station</Link> is behind this branch.
                      </span>
                    </p>
                  )}
                  {!b.placeholder && (
                    <div className="branch__actions">
                      <a
                        className="branch__map"
                        href={mapsLink(`${BANK.nameEn} ${b.address}`)}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span className="branch__map-pin" aria-hidden="true">
                          <Icon name="pin" size={18} />
                        </span>
                        <span className="branch__map-text">
                          Open in Google Maps
                          <small>Directions to {b.name.replace(/ \(.*\)$/, '')}</small>
                        </span>
                        <span className="branch__map-arrow" aria-hidden="true">
                          <Icon name="arrow" size={16} />
                        </span>
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                      {(b.phone || b.mobile) && (
                        <a className="branch__call" href={telHref((b.phone || b.mobile)!)}>
                          <Icon name="phone" size={17} /> Call
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <ContactBand />
    </>
  )
}

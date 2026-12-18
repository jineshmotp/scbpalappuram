import ContactBand from '../components/ContactBand'
import Icon from '../components/Icon'
import InaugurationGallery from '../components/InaugurationGallery'
import SolarScene from '../components/SolarScene'
import { Ml } from '../components/bits'
import { BANK, EV } from '../data/site'
import { gsap, MOTION_OK, useGSAP } from '../lib/gsap'
import { useRef } from 'react'
import { useScrollReveal } from '../lib/useScrollReveal'

// From Zeon's "Initiate Charging" sheet at the station
const CHARGE_WAYS = [
  {
    title: 'With the mobile app',
    ml: 'മൊബൈൽ ആപ്പ് വഴി',
    icon: 'phone',
    start: ['Plug the connector into your vehicle.', 'Scan the QR code on the charger.', 'Tap Start Charging.'],
    stop: ['Stop charging in the mobile app.', 'Unplug and put the plug back on the charger.'],
  },
  {
    title: 'With a Zeon RFID key',
    ml: 'RFID കീ വഴി',
    icon: 'lock',
    start: ['Select RFID on the charger.', 'Plug the connector into your vehicle.', 'Tap your Zeon RFID key on the reader.'],
    stop: ['Tap your RFID key on the reader.', 'Unplug and put the plug back on the charger.'],
  },
] as const

export default function EvCharging() {
  useScrollReveal()
  const root = useRef<HTMLElement>(null)
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        // Arrival: title rises, the "first in Palakkad" note slides in, then each spec slides in with
        // its icon popping and the kW figure counting up.
        const kw = { v: 0 }
        const kwEl = root.current?.querySelector<HTMLElement>('.ev-hero__kw')
        gsap
          .timeline({ defaults: { ease: 'power3.out' } })
          .from('.ev-hero__ml', { yPercent: 50, autoAlpha: 0, duration: 0.8 })
          .from('.ev-hero__en', { y: 14, autoAlpha: 0, duration: 0.6 }, '-=0.5')
          .from('.ev-hero__first', { autoAlpha: 0, x: -24, duration: 0.7 }, '-=0.3')
          .from('.ev-hero__spec', { x: -40, autoAlpha: 0, duration: 0.6, stagger: 0.14 }, '-=0.3')
          .from('.ev-hero__spec svg', { scale: 0, rotate: -90, duration: 0.6, ease: 'back.out(2.6)', stagger: 0.14 }, '<0.15')
          .to(
            kw,
            {
              v: BANK.evPowerKw,
              duration: 1.4,
              ease: 'power2.out',
              onUpdate: () => {
                if (kwEl) kwEl.textContent = String(Math.round(kw.v))
              },
            },
            '<',
          )
          .add(() => root.current?.classList.add('is-live'))
          // Then, quietly while the page is open: the bolt flickers with charge, the clock ticks, the sun
          // turns, and a light sweeps across the power row now and then (CSS, once is-live).
          .to('.ev-hero__spec--big svg', {
            keyframes: [
              { opacity: 0.35, duration: 0.08 },
              { opacity: 1, duration: 0.12 },
              { opacity: 0.5, duration: 0.06 },
              { opacity: 1, duration: 0.2 },
            ],
            repeat: -1,
            repeatDelay: 2.6,
          })
          .to('.ev-hero__spec--sun svg', { rotate: 360, duration: 14, ease: 'none', repeat: -1 }, '<')
          .to('.ev-hero__spec--clock svg', { rotate: 10, duration: 1, ease: 'steps(4)', repeat: -1, yoyo: true }, '<')
      })
      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <>
      <section ref={root} className="ev-hero">
        <div className="container ev-hero__grid">
          <div>
            <Ml as="h1" className="ev-hero__ml">
              സോളാർ ഇ.വി. ചാർജിംഗ് സ്റ്റേഷൻ
            </Ml>
            <p className="ev-hero__en">Solar based EV charging station, run by {BANK.nameEn}.</p>
            <p className="ev-hero__first">
              <Ml>{EV.firstMl}</Ml>
              <span>{EV.first}.</span>
            </p>
            <ul className="ev-hero__specs">
              <li className="ev-hero__spec ev-hero__spec--big">
                <Icon name="bolt" size={34} />
                <strong>
                  <span className="ev-hero__kw">{BANK.evPowerKw}</span> kW
                </strong>
                <span>Super fast charging</span>
              </li>
              <li className="ev-hero__spec ev-hero__spec--clock">
                <Icon name="clock" size={28} />
                <strong>24 hr</strong>
                <span>Open 24x7 to all kinds of electric vehicles</span>
              </li>
              <li className="ev-hero__spec ev-hero__spec--sun">
                <Icon name="sun" size={28} />
                <strong>Solar</strong>
                <span>Solar based charging station</span>
              </li>
            </ul>
          </div>
          <div className="ev-hero__art">
            <SolarScene delay={0.3} />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container ev-station">
          <figure className="ev-station__photo">
            <img src={`${import.meta.env.BASE_URL}images/ev-station-canopy.webp`} width={1500} height={1000} loading="lazy" decoding="async" alt="The SRK SCB EV charging station: a green and white canopy reading EV Charging Station, Zeon, over a fast charger and parking bay" />
          </figure>
          <div>
            <h2 className="h2">
              The station <Ml className="h2__ml">ചാർജിംഗ് സ്റ്റേഷൻ</Ml>
            </h2>
            <div className="ev-where">
              <span className="ev-where__icon" aria-hidden="true">
                <Icon name="pin" size={20} />
              </span>
              <div className="ev-where__text">
                <p className="ev-where__addr">{EV.address}</p>
                <Ml as="p" className="ev-where__ml">
                  {EV.addressMl}
                </Ml>
                <p className="ev-where__site">{EV.site}.</p>
              </div>
              <a
                className="btn btn--solid btn--sm ev-where__go"
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${EV.address}, ${BANK.district}, ${BANK.state}`)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Directions<span className="sr-only"> to the station (opens in a new tab)</span>
              </a>
            </div>
            <dl className="ev-spec">
              <div>
                <dt>
                  <Icon name="bolt" size={18} /> Power
                </dt>
                <dd>
                  <strong>{BANK.evPowerKw} kW</strong> super-fast charging
                </dd>
              </div>
              <div>
                <dt>
                  <Icon name="clock" size={18} /> Hours
                </dt>
                <dd>
                  <strong>24×7</strong> open every day
                </dd>
              </div>
              <div>
                <dt>
                  <Icon name="sun" size={18} /> Solar
                </dt>
                <dd>
                  <strong>{EV.solarKw} kW</strong> solar plant at the station
                </dd>
              </div>
              <div>
                <dt>
                  <Icon name="ev" size={18} /> Charger
                </dt>
                <dd>
                  <strong>{EV.charger}</strong> fast charger
                </dd>
              </div>
              <div className="ev-spec__wide">
                <dt>
                  <Icon name="award" size={18} /> Partners
                </dt>
                <dd>{EV.partners.join(' and ')}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section id="inauguration" className="section section--plain">
        <div className="container">
          <InaugurationGallery />
        </div>
      </section>

      <section className="section section--mist">
        <div className="container">
          <h2 className="h2">
            How to charge <Ml className="h2__ml">എങ്ങനെ ചാർജ് ചെയ്യാം</Ml>
          </h2>
          <p className="charge__lead">
            The charger runs on the {EV.app} app. Set it up once, then start each charge with the app or a Zeon RFID key. You pay from the
            money in your Zeon account.
          </p>

          <h3 className="charge__sub">
            First time <Ml>ആദ്യമായി ഉപയോഗിക്കുമ്പോൾ</Ml>
          </h3>
          <ol className="steps steps--four">
            <li>
              <span className="steps__n">1</span>
              <h3>Download the app</h3>
              <p>Get the {EV.app} app on your phone.</p>
            </li>
            <li>
              <span className="steps__n">2</span>
              <h3>Register</h3>
              <p>Create a new Zeon customer account.</p>
            </li>
            <li>
              <span className="steps__n">3</span>
              <h3>Add money</h3>
              <p>Top up your Zeon account in the app.</p>
            </li>
            <li>
              <span className="steps__n">4</span>
              <h3>Charge</h3>
              <p>Use the app or a Zeon RFID key to charge your EV.</p>
            </li>
          </ol>

          <div className="charge__ways">
            {CHARGE_WAYS.map((w) => (
              <article key={w.title} className="charge__way">
                <h3 className="charge__way-title">
                  <Icon name={w.icon} size={22} />
                  {w.title} <Ml>{w.ml}</Ml>
                </h3>
                <p className="charge__tag charge__tag--start">Start</p>
                <ol className="charge__list">
                  {w.start.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ol>
                <p className="charge__tag charge__tag--stop">Stop</p>
                <ol className="charge__list">
                  {w.stop.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ol>
              </article>
            ))}
          </div>

          <div className="charge__auto">
            <Icon name="bolt" size={24} />
            <div>
              <h3>This charger is Autocharge ready</h3>
              <p>
                Start a charge with the mobile app, then tap <strong>Request Autocharge</strong> on the charging progress screen.
              </p>
            </div>
          </div>

          <div className="charge__help">
            <p>
              Zeon customer help:{' '}
              <a href={EV.helpHref}>
                <strong>{EV.helpPhone}</strong>
              </a>
            </p>
            <p className="charge__stores">
              Get the app:{' '}
              <a href={EV.playStore} target="_blank" rel="noopener noreferrer">
                Google Play<span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a href={EV.appStore} target="_blank" rel="noopener noreferrer">
                App Store<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </p>
          </div>
        </div>
      </section>

      <ContactBand />
    </>
  )
}

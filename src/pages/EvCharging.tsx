import ContactBand from '../components/ContactBand'
import Icon from '../components/Icon'
import InaugurationGallery from '../components/InaugurationGallery'
import SolarScene from '../components/SolarScene'
import { Ml, Placeholder } from '../components/bits'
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
        gsap
          .timeline({ defaults: { ease: 'power3.out' } })
          .from('.ev-hero__ml', { yPercent: 50, autoAlpha: 0, duration: 0.8 })
          .from('.ev-hero__en, .ev-hero__spec', { y: 14, autoAlpha: 0, duration: 0.6, stagger: 0.08 }, '-=0.5')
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
                <strong>{BANK.evPowerKw} kW</strong>
                <span>Super fast charging</span>
              </li>
              <li className="ev-hero__spec">
                <Icon name="clock" size={28} />
                <strong>24 hr</strong>
                <span>Open 24x7 to all kinds of electric vehicles</span>
              </li>
              <li className="ev-hero__spec">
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
            <dl className="ev-facts">
              <div>
                <dt>Where</dt>
                <dd>
                  {EV.address}
                  <br />
                  <Ml>{EV.addressMl}</Ml>
                  <br />
                  {EV.site}.
                </dd>
              </div>
              <div>
                <dt>Power</dt>
                <dd>{BANK.evPowerKw} kW super-fast charging</dd>
              </div>
              <div>
                <dt>Hours</dt>
                <dd>24x7, every day</dd>
              </div>
              <div>
                <dt>Solar</dt>
                <dd>{EV.solarKw} kW solar plant at the station</dd>
              </div>
              <div>
                <dt>Charger</dt>
                <dd>{EV.charger}</dd>
              </div>
              <div>
                <dt>Partners</dt>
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

      <section className="section section--plain">
        <div className="container ev-info">
          <div className="ev-info__card">
            <h2 className="h3">Charging rate</h2>
            <Placeholder>Tariff per kWh or per session.</Placeholder>
          </div>
          <div className="ev-info__card">
            <h2 className="h3">Connector types</h2>
            <p>Open to all kinds of electric vehicles.</p>
            <Placeholder>Connector types (for example CCS2).</Placeholder>
          </div>
          <div className="ev-info__card">
            <h2 className="h3">Location</h2>
            <p>
              {EV.address}, {BANK.district}
              <br />
              <Ml>{EV.addressMl}</Ml>
            </p>
            <a className="link-more" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${EV.address}, ${BANK.district}, ${BANK.state}`)}`} target="_blank" rel="noopener noreferrer">
              Open in Google Maps
            </a>
          </div>
          <div className="ev-info__card">
            <h2 className="h3">Help</h2>
            <p>
              Call <a href={BANK.phoneHref}>{BANK.phone}</a> or WhatsApp{' '}
              <a href={BANK.whatsappHref} target="_blank" rel="noopener noreferrer">
                {BANK.whatsapp}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
      <ContactBand />
    </>
  )
}

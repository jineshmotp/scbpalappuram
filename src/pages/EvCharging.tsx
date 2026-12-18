import ContactBand from '../components/ContactBand'
import Icon from '../components/Icon'
import SolarScene from '../components/SolarScene'
import { Ml, Placeholder } from '../components/bits'
import { BANK, EV } from '../data/site'
import { gsap, MOTION_OK, useGSAP } from '../lib/gsap'
import { useRef } from 'react'
import { useScrollReveal } from '../lib/useScrollReveal'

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
            <img src={`${import.meta.env.BASE_URL}images/ev-station.jpg`} width={744} height={350} loading="lazy" decoding="async" alt="The SRK SCB EV charging station canopy with a Zeon fast charger, behind the bank's Lakkidi branch" />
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

      <section className="section section--mist">
        <div className="container">
          <h2 className="h2">
            How to charge <Ml className="h2__ml">എങ്ങനെ ചാർജ് ചെയ്യാം</Ml>
          </h2>
          <ol className="steps">
            <li>
              <span className="steps__n">1</span>
              <h3>Drive in</h3>
              <p>Park at the charging bay under the station canopy.</p>
            </li>
            <li>
              <span className="steps__n">2</span>
              <h3>Plug in and start</h3>
              <Placeholder>How a session is started (app, RFID card or QR code) and which app to use.</Placeholder>
            </li>
            <li>
              <span className="steps__n">3</span>
              <h3>Charge and pay</h3>
              <Placeholder>How customers pay (UPI, app wallet, card) and the receipt process.</Placeholder>
            </li>
          </ol>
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

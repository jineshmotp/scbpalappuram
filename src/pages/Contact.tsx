import { Link } from '../components/PageLink'
import Icon from '../components/Icon'
import { PageHead } from '../components/Layout'
import { Ml } from '../components/bits'
import Thread from '../components/Thread'
import { BANK } from '../data/site'
import { useScrollReveal } from '../lib/useScrollReveal'

const MAP = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${BANK.nameEn} ${BANK.place} ${BANK.district}`)}`

export default function Contact() {
  useScrollReveal()
  return (
    <>
      <PageHead ml="ബന്ധപ്പെടുക" en="Contact us" lead={<p>Call, send a WhatsApp message or visit us in {BANK.place}.</p>} />
      <section className="section">
        <div className="container">
        <Thread lead="pin">
        <div className="contact">
          <a className="contact__card contact__card--primary" href={BANK.phoneHref}>
            <Icon name="phone" size={32} />
            <span className="contact__label">
              Phone <Ml>ഫോൺ</Ml>
            </span>
            <span className="contact__value">{BANK.phone}</span>
            <span className="contact__go">
              Call now <Icon name="arrow" size={16} />
            </span>
          </a>
          <a className="contact__card" href={BANK.whatsappHref} target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" size={32} />
            <span className="contact__label">
              WhatsApp <Ml>വാട്ട്സ്ആപ്പ്</Ml>
            </span>
            <span className="contact__value">{BANK.whatsapp}</span>
            <span className="contact__go">
              Chat on WhatsApp <Icon name="arrow" size={16} />
            </span>
          </a>
          <a className="contact__card" href={MAP} target="_blank" rel="noopener noreferrer">
            <Icon name="pin" size={32} />
            <span className="contact__label">
              Address <Ml>വിലാസം</Ml>
            </span>
            <span className="contact__value contact__value--sm">
              {BANK.nameEn}
              <br />
              {BANK.postOffice}, {BANK.district}, {BANK.state}
            </span>
            <span className="contact__go">
              Directions <Icon name="arrow" size={16} />
            </span>
          </a>
        </div>
        <div className="cinfo">
          <article className="cinfo__card cinfo__card--hours">
            <h2 className="cinfo__title">
              <span className="cinfo__icon" aria-hidden="true">
                <Icon name="clock" size={20} />
              </span>
              Office hours <Ml className="cinfo__ml">പ്രവൃത്തി സമയം</Ml>
            </h2>
            <dl className="cinfo__hours">
              <div>
                <dt>Monday – Friday</dt>
                <dd>9:00 AM – 4:00 PM</dd>
              </div>
              <div>
                <dt>Saturday</dt>
                <dd>9:00 AM – 1:00 PM</dd>
              </div>
              <div>
                <dt>Sunday</dt>
                <dd className="cinfo__muted">Please call to confirm</dd>
              </div>
            </dl>
            <p className="cinfo__note">Head office, Palappuram. Branches open from 8 AM; the 19th Mile evening branch is open until 8 PM.</p>
            <Link to="/branches" className="cinfo__go">
              All branch hours <Icon name="arrow" size={16} />
            </Link>
          </article>

          <article className="cinfo__card cinfo__card--wide">
            <h2 className="cinfo__title">
              <span className="cinfo__icon" aria-hidden="true">
                <Icon name="mail" size={20} />
              </span>
              Email <Ml className="cinfo__ml">ഇമെയിൽ</Ml>
            </h2>
            <a className="cinfo__big" href={`mailto:${BANK.email}`}>
              {BANK.email}
            </a>
            <p className="cinfo__note">For letters and documents. For anything urgent, please call.</p>
          </article>

          <article className="cinfo__card cinfo__card--wide">
            <h2 className="cinfo__title">
              <span className="cinfo__icon" aria-hidden="true">
                <Icon name="share" size={20} />
              </span>
              Social media <Ml className="cinfo__ml">സോഷ്യൽ മീഡിയ</Ml>
            </h2>
            <ul className="social-links">
              {[
                { name: 'Facebook', icon: 'facebook', handle: BANK.facebookName, href: BANK.facebookUrl },
                { name: 'Instagram', icon: 'instagram', handle: BANK.instagram, href: BANK.instagramUrl },
              ].map((x) => (
                <li key={x.name}>
                  <a className="social-link" href={x.href} target="_blank" rel="noopener noreferrer">
                    <span className="social-link__icon" aria-hidden="true">
                      <Icon name={x.icon} size={22} />
                    </span>
                    <span className="social-link__text">
                      <span className="social-link__name">{x.name}</span>
                      <span className="social-link__handle">{x.handle}</span>
                    </span>
                    <Icon name="arrow" size={16} className="social-link__go" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </article>
        </div>
        </Thread>
        </div>
      </section>
    </>
  )
}

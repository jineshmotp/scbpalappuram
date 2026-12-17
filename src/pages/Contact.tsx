import { Link } from 'react-router'
import Icon from '../components/Icon'
import { PageHead } from '../components/Layout'
import { Ml, Placeholder } from '../components/bits'
import { BANK } from '../data/site'
import { useScrollReveal } from '../lib/useScrollReveal'

const MAP = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${BANK.nameEn} ${BANK.place} ${BANK.district}`)}`

export default function Contact() {
  useScrollReveal()
  return (
    <>
      <PageHead ml="ബന്ധപ്പെടുക" en="Contact us" lead={<p>Call, send a WhatsApp message or visit us in {BANK.place}.</p>} />
      <section className="section">
        <div className="container contact">
          <a className="contact__card contact__card--primary" href={BANK.phoneHref}>
            <Icon name="phone" size={32} />
            <span className="contact__label">
              Phone <Ml>ഫോൺ</Ml>
            </span>
            <span className="contact__value">{BANK.phone}</span>
          </a>
          <a className="contact__card" href={BANK.whatsappHref} target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" size={32} />
            <span className="contact__label">
              WhatsApp <Ml>വാട്ട്സ്ആപ്പ്</Ml>
            </span>
            <span className="contact__value">{BANK.whatsapp}</span>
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
            <span className="link-more">Open in Google Maps</span>
          </a>
        </div>
        <div className="container contact__more">
          <div>
            <h2 className="h3">Office hours</h2>
            <Placeholder>Working days and hours of the main office.</Placeholder>
          </div>
          <div>
            <h2 className="h3">Email</h2>
            <p>
              <a href={`mailto:${BANK.email}`}>{BANK.email}</a>
            </p>
          </div>
          <div>
            <h2 className="h3">Postal address</h2>
            <p>
              {BANK.nameEn}, {BANK.postOffice}, {BANK.district}, {BANK.state}
            </p>
            <Placeholder inline>PIN code</Placeholder>
          </div>
          <div>
            <h2 className="h3">Social media</h2>
            <p>
              Facebook: {BANK.facebookName}
              <br />
              Instagram: {BANK.instagram}
            </p>
          </div>
          <div>
            <h2 className="h3">Other branches</h2>
            <p>
              <Link to="/branches" className="link-more">
                See all {BANK.branches} branches
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  )
}

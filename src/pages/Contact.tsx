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
            <dl className="branch__hours">
              <div>
                <dt>Head office, Mon – Fri</dt>
                <dd>9:00 AM – 4:00 PM</dd>
              </div>
              <div>
                <dt>Saturday</dt>
                <dd>9:00 AM – 1:00 PM</dd>
              </div>
            </dl>
            <p>
              Branches open from 8 AM; the 19th Mile evening branch is open until 8 PM. <Link to="/branches">All branch hours</Link>
            </p>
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
      <section className="section section--cream visit" aria-labelledby="visit-h">
        <div className="container visit__grid">
          <figure className="visit__photo">
            <img src={`${import.meta.env.BASE_URL}images/bank-palappuram.webp`} width={1601} height={983} loading="lazy" decoding="async" alt="The bank building at Palappuram, beside the road, with the bank's name on a red sign" />
          </figure>
          <div className="visit__body">
            <h2 className="h2" id="visit-h">
              Visit the bank <Ml className="h2__ml">ബാങ്കിലേക്ക് വരൂ</Ml>
            </h2>
            <p>
              {BANK.nameEn}, {BANK.postOffice}, {BANK.district}. Look for the red sign with the bank’s name.
            </p>
            <p>
              Head office: 9:00 AM – 4:00 PM, Saturday 9:00 AM – 1:00 PM.
            </p>
            <a className="btn btn--solid" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${BANK.nameEn} ${BANK.place} ${BANK.district}`)}`} target="_blank" rel="noopener noreferrer">
              Open in Google Maps
            </a>
          </div>
        </div>
      </section>
    </>
  )
}

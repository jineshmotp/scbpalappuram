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
            <span className="contact__go">
              Directions <Icon name="arrow" size={16} />
            </span>
          </a>
        </div>
        <div className="container cinfo">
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

          <article className="cinfo__card">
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

          <article className="cinfo__card">
            <h2 className="cinfo__title">
              <span className="cinfo__icon" aria-hidden="true">
                <Icon name="pin" size={20} />
              </span>
              Postal address <Ml className="cinfo__ml">തപാൽ വിലാസം</Ml>
            </h2>
            <address className="cinfo__address">
              {BANK.nameEn}
              <br />
              {BANK.postOffice}
              <br />
              {BANK.district}, {BANK.state}
            </address>
            <Placeholder inline>PIN code</Placeholder>
          </article>

          <article className="cinfo__card">
            <h2 className="cinfo__title">
              <span className="cinfo__icon" aria-hidden="true">
                <Icon name="share" size={20} />
              </span>
              Social media <Ml className="cinfo__ml">സോഷ്യൽ മീഡിയ</Ml>
            </h2>
            <dl className="cinfo__social">
              <div>
                <dt>Facebook</dt>
                <dd>{BANK.facebookName}</dd>
              </div>
              <div>
                <dt>Instagram</dt>
                <dd>{BANK.instagram}</dd>
              </div>
            </dl>
          </article>

          <Link to="/branches" className="cinfo__branches">
            <span className="cinfo__icon cinfo__icon--light" aria-hidden="true">
              <Icon name="branches" size={22} />
            </span>
            <span className="cinfo__branches-text">
              <strong>
                {BANK.branches} branches near you <Ml>ശാഖകൾ</Ml>
              </strong>
              <span>Palappuram, Lakkidi, Meetna, Lakkidi Gate and 19th Mile</span>
            </span>
            <span className="cinfo__branches-btn">
              See all branches <Icon name="arrow" size={16} />
            </span>
          </Link>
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

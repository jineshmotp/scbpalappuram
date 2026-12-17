import Icon from './Icon'
import { Ml } from './bits'
import { BANK } from '../data/site'

export default function ContactBand() {
  return (
    <section className="contact-band">
      <div className="container contact-band__inner">
        <div>
          <Ml as="h2" className="contact-band__ml">
            ഞങ്ങളെ ബന്ധപ്പെടുക
          </Ml>
          <p className="contact-band__en">
            Visit us in {BANK.place}, {BANK.district}, or reach us by phone or WhatsApp.
          </p>
        </div>
        <div className="contact-band__actions">
          <a className="btn btn--gold btn--lg" href={BANK.phoneHref}>
            <Icon name="phone" size={20} /> {BANK.phone}
          </a>
          <a className="btn btn--ghost-light btn--lg" href={BANK.whatsappHref} target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" size={20} /> WhatsApp {BANK.whatsapp}
          </a>
        </div>
      </div>
    </section>
  )
}


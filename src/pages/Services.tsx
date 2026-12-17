import { Link } from 'react-router'
import ContactBand from '../components/ContactBand'
import Icon, { type IconName } from '../components/Icon'
import { PageHead } from '../components/Layout'
import { Ml, Placeholder } from '../components/bits'
import { BANK } from '../data/site'
import { useScrollReveal } from '../lib/useScrollReveal'

type Block = { id: string; icon: IconName; en: string; ml: string; text: string; need: string; link?: { to: string; label: string } }

const BLOCKS: Block[] = [
  {
    id: 'savings',
    icon: 'savings',
    en: 'Savings account',
    ml: 'സേവിംഗ്സ് അക്കൗണ്ട്',
    text: 'Open a savings account for your everyday money with your local cooperative bank.',
    need: 'Account types, minimum balance, interest rate and documents required.',
  },
  {
    id: 'deposits',
    icon: 'deposits',
    en: 'Deposit schemes',
    ml: 'നിക്ഷേപ പദ്ധതികൾ',
    text: 'Secure and growth-oriented savings plans for members and the public.',
    need: 'List of deposit schemes (fixed, recurring and others), periods and current interest rates.',
  },
  {
    id: 'loans',
    icon: 'loans',
    en: 'Loan facilities',
    ml: 'വായ്പകൾ',
    text: 'Loans for individuals, business and community needs.',
    need: 'Loan types offered, interest rates, eligibility and documents required.',
  },
  {
    id: 'membership',
    icon: 'membership',
    en: 'Membership',
    ml: 'അംഗത്വം',
    text: 'Become a member of the cooperative and take part in the bank that serves your community.',
    need: 'Who can join, share value, membership benefits and how to apply.',
  },
  {
    id: 'solar',
    icon: 'solar',
    en: 'Solar schemes & community services',
    ml: 'സൗരോർജ്ജ പദ്ധതികൾ',
    text: 'Initiatives for sustainable local development, including solar energy.',
    need: 'Details of the solar schemes (for homes, farms or businesses) and how to apply.',
  },
  {
    id: 'ev',
    icon: 'ev',
    en: 'EV charging station',
    ml: 'ഇ.വി. ചാർജിംഗ് സ്റ്റേഷൻ',
    text: `Solar based ${BANK.evPowerKw} kW super fast charging, open 24 hours every day.`,
    need: '',
    link: { to: '/ev-charging', label: 'See EV charging' },
  },
]

export default function Services() {
  useScrollReveal()
  return (
    <>
      <PageHead
        ml="ബാങ്കിംഗ് സേവനങ്ങൾ"
        en="Banking services"
        lead={<p>Deposits, loans, savings, membership and solar schemes from your cooperative bank in {BANK.place}.</p>}
      >
        <nav className="chips" aria-label="Jump to a service">
          {BLOCKS.map((b) =>
            b.link ? (
              <Link key={b.id} to={b.link.to} className="chip">
                {b.en}
              </Link>
            ) : (
              <a key={b.id} href={`#${b.id}`} className="chip">
                {b.en}
              </a>
            ),
          )}
        </nav>
      </PageHead>

      <section className="section">
        <div className="container services">
          {BLOCKS.map((b) => (
            <article key={b.id} id={b.id} className={`service ${b.id === 'ev' ? 'service--ev' : ''}`}>
              <span className="service__icon">
                <Icon name={b.icon} size={34} />
              </span>
              <div className="service__body">
                <h2 className="service__title">
                  <Ml className="service__ml">{b.ml}</Ml>
                  <span>{b.en}</span>
                </h2>
                <p>{b.text}</p>
                {b.need && <Placeholder>{b.need}</Placeholder>}
                {b.link && (
                  <Link to={b.link.to} className="btn btn--solid">
                    {b.link.label}
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
        <div className="container">
          <p className="note">
            For current interest rates and eligibility, please call <a href={BANK.phoneHref}>{BANK.phone}</a> or visit the nearest branch.
          </p>
        </div>
      </section>
      <ContactBand />
    </>
  )
}

import { Link } from 'react-router'
import ContactBand from '../components/ContactBand'
import Icon, { type IconName } from '../components/Icon'
import { PageHead } from '../components/Layout'
import { Ml, Placeholder } from '../components/bits'
import { BANK, DEPOSIT_RATES, OTHER_SERVICES, REPORT, SCHEMES, WELFARE, telHref } from '../data/site'
import RateTable from '../components/RateTable'
import Calculators from '../components/Calculators'
import { useScrollReveal } from '../lib/useScrollReveal'

type Block = { id: string; icon: IconName; en: string; ml: string; text: string; need: string; points?: readonly string[]; link?: { to: string; label: string } }

const BLOCKS: Block[] = [
  {
    id: 'savings',
    icon: 'savings',
    en: 'Savings account',
    ml: 'സേവിംഗ്സ് അക്കൗണ്ട്',
    text: `Open a savings account for your everyday money with your local cooperative bank. Savings bank interest: ${DEPOSIT_RATES.savings.toFixed(2)}% a year.`,
    need: 'Account types, minimum balance and documents required.',
  },
  {
    id: 'deposits',
    icon: 'deposits',
    en: 'Deposit schemes',
    ml: 'നിക്ഷേപ പദ്ധതികൾ',
    text: `Fixed deposits from 15 days, at up to ${DEPOSIT_RATES.rows[DEPOSIT_RATES.rows.length - 1].rate.toFixed(2)}% a year, and ${DEPOSIT_RATES.seniorExtra}% more for senior citizens. Special schemes like Kudumbathinu Oru Karuthal.`,
    need: '',
    points: ['Fixed deposit', 'Savings deposit', 'Current deposit', 'Recurring deposit', 'Daily deposit', 'Kudumbathinu Oru Karuthal'],
    link: { to: '#rates', label: 'See interest rates' },
  },
  {
    id: 'loans',
    icon: 'loans',
    en: 'Loan facilities',
    ml: 'വായ്പകൾ',
    text: 'Loans for every need of our members, with gold loans given quickly at a low rate of interest.',
    need: 'Interest rates, eligibility and documents for each loan.',
    points: [
      'Farm gold loan at 7% interest',
      'Kisan Credit Card (KCC) loans for farmers',
      'Vehicle loan',
      'Housing loan',
      'Solar loan',
      'Loan to buy gold',
      'Property loan, covered by the risk fund',
      'Salary certificate loan',
      'Collateral-free loans for Kudumbashree members',
      'Interest-free MDS loans, monthly chits of different amounts',
      'Deposit loan, up to 85% of the deposit',
    ],
    link: { to: '#calculator', label: 'Work out your EMI' },
  },
  {
    id: 'locker',
    icon: 'locker',
    en: 'Safe deposit locker',
    ml: 'സേഫ് ഡെപ്പോസിറ്റ് ലോക്കർ',
    text: 'Lockers for gold, documents and valuables, available at all branches.',
    need: 'Locker sizes and yearly rent.',
  },
  {
    id: 'membership',
    icon: 'membership',
    en: 'Membership',
    ml: 'അംഗത്വം',
    text: `Become a member of the cooperative and take part in the bank that serves your community. ${REPORT.members.toLocaleString('en-IN')} members on ${REPORT.asOn}.`,
    need: 'Share value and how to apply.',
    points: [
      'A class: people living in the bank’s area of work',
      'B class: the Government',
      'C class: gold loan members',
      'D class: monthly savings scheme (MSS) members',
    ],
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
          {[...BLOCKS, { id: 'welfare', en: 'Member welfare' }, { id: 'rates', en: 'Interest rates' }, { id: 'calculator', en: 'Calculators' }, { id: 'schemes', en: 'Special schemes' }, { id: 'more', en: 'Other services' }].map((b) =>
            'link' in b && b.link && !b.link.to.startsWith('#') ? (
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
                {b.points && (
                  <ul className="service__points">
                    {b.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                )}
                {b.need && <Placeholder>{b.need}</Placeholder>}
                {b.link &&
                  (b.link.to.startsWith('#') ? (
                    <a href={b.link.to} className="btn btn--outline">
                      {b.link.label}
                    </a>
                  ) : (
                    <Link to={b.link.to} className="btn btn--solid">
                      {b.link.label}
                    </Link>
                  ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="welfare" className="section">
        <div className="container">
          <h2 className="h2">
            Member welfare <Ml className="h2__ml">അംഗ ക്ഷേമ പദ്ധതികൾ</Ml>
          </h2>
          <p className="section-lead">Help for members and their families when they need it most.</p>
          <div className="welfare">
            {WELFARE.map((w) => (
              <article key={w.en} className="welfare__card">
                <h3>
                  {w.en} <Ml>{w.ml}</Ml>
                </h3>
                <p>{w.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="rates" className="section section--cream">
        <div className="container">
          <h2 className="h2">
            Fixed deposit interest rates <Ml className="h2__ml">നിക്ഷേപ പലിശ നിരക്കുകൾ</Ml>
          </h2>
          <RateTable />
        </div>
      </section>

      <section id="calculator" className="section">
        <div className="container">
          <h2 className="h2">
            Plan your savings and loans <Ml className="h2__ml">കണക്കാക്കാം</Ml>
          </h2>
          <p className="section-lead">See what your deposit will earn, or what a loan will cost each month.</p>
          <Calculators />
        </div>
      </section>

      <section id="schemes" className="section section--cream">
        <div className="container">
          <h2 className="h2">
            Special schemes <Ml className="h2__ml">പ്രത്യേക പദ്ധതികൾ</Ml>
          </h2>
          {SCHEMES.filter((sc) => sc.key === 'karuthal').map((sc) => (
            <article key={sc.key} className="scheme">
              <figure className="scheme__media">
                <img src={`${import.meta.env.BASE_URL}${'image' in sc ? sc.image : ''}`} width={1440} height={1800} loading="lazy" decoding="async" alt="The bank’s poster for the Kudumbathinu Oru Karuthal deposit scheme" />
              </figure>
              <div className="scheme__body">
                <p className="scheme__tag">{sc.tag}</p>
                <h3 className="scheme__title">
                  <Ml>{sc.ml}</Ml>
                  <span>{sc.en}</span>
                </h3>
                <p>{sc.body}</p>
                <ul className="scheme__points">
                  {sc.points.map((pt) => (
                    <li key={pt}>
                      <Icon name="shield" size={20} /> {pt}
                    </li>
                  ))}
                </ul>
                <a className="btn btn--solid" href={`${BANK.whatsappHref}?text=${encodeURIComponent('Hello, please share details of the Kudumbathinu Oru Karuthal deposit scheme.')}`} target="_blank" rel="noopener noreferrer">
                  <Icon name="whatsapp" size={18} /> Ask about this scheme
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="more" className="section">
        <div className="container">
          <h2 className="h2">
            More from the bank <Ml className="h2__ml">മറ്റ് സേവനങ്ങൾ</Ml>
          </h2>
          <ul className="more-grid">
            {OTHER_SERVICES.map((o) => (
              <li key={o.en} className="more-card">
                <div className={`more-card__media${o.image ? '' : ' more-card__media--art'}`}>
                  {o.image ? (
                    <img
                      src={`${import.meta.env.BASE_URL}${o.image}`}
                      width={1200}
                      height={900}
                      loading="lazy"
                      decoding="async"
                      alt={`${o.en}, ${o.where}`}
                    />
                  ) : (
                    <Icon name={o.icon} size={96} />
                  )}
                  <span className="more-card__badge" aria-hidden="true">
                    <Icon name={o.icon} size={26} />
                  </span>
                </div>
                <div className="more-card__body">
                  <h3>
                    <Ml>{o.ml}</Ml>
                    <span>{o.en}</span>
                  </h3>
                  <p className="more-card__what">{o.what}</p>
                  <p className="more-card__where">
                    <Icon name="pin" size={18} />
                    <span>
                      {o.where}
                      <Ml className="more-card__ml">{o.whereMl}</Ml>
                    </span>
                  </p>
                  <div className="more-card__actions">
                    {o.phone ? (
                      <a className="more-card__call" href={telHref(o.phone)}>
                        <Icon name="phone" size={17} />
                        <span>
                          Call
                          <small>{o.phone.replace(/(\d{4})(\d{3})(\d{3})/, '$1 $2 $3')}</small>
                        </span>
                      </a>
                    ) : (
                      <Placeholder inline>Phone number</Placeholder>
                    )}
                    <a
                      className="more-card__map"
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(o.map)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Icon name="pin" size={17} /> <span className="more-card__map-g">Google </span>Maps
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <p className="note">
            For anything else, call <a href={BANK.phoneHref}>{BANK.phone}</a> or visit the nearest branch.
          </p>
        </div>
      </section>
      <ContactBand />
    </>
  )
}

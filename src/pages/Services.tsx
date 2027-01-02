import { Link } from '../components/PageLink'
import ContactBand from '../components/ContactBand'
import Icon, { type IconName } from '../components/Icon'
import { PageHead } from '../components/Layout'
import { Ml, Placeholder } from '../components/bits'
import { BANK, OTHER_SERVICES, SCHEMES, WELFARE, telHref } from '../data/site'
import ServicesStory from '../components/ServicesStory'
import RateTable from '../components/RateTable'
import Calculators from '../components/Calculators'
import { useScrollReveal } from '../lib/useScrollReveal'

// What each service is, is told by ServicesStory; these are the full lists that do not fit there.
const LISTS: { icon: IconName; en: string; ml: string; wide: boolean; points: readonly string[] }[] = [
  {
    icon: 'loans',
    en: 'All our loans',
    ml: 'വായ്പകൾ',
    wide: true,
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
  },
  {
    icon: 'deposits',
    en: 'Types of deposit',
    ml: 'നിക്ഷേപങ്ങൾ',
    wide: false,
    points: ['Fixed deposit', 'Savings deposit', 'Current deposit', 'Recurring deposit', 'Daily deposit', 'Kudumbathinu Oru Karuthal'],
  },
  {
    icon: 'membership',
    en: 'Classes of member',
    ml: 'അംഗത്വം',
    wide: false,
    points: [
      'A class: people living in the bank’s area of work',
      'B class: the Government',
      'C class: gold loan members',
      'D class: monthly savings scheme (MSS) members',
    ],
  },
]

const CHIPS = [
  ['savings', 'Savings account'],
  ['deposits', 'Deposit schemes'],
  ['loans', 'Loan facilities'],
  ['locker', 'Safe deposit locker'],
  ['membership', 'Membership'],
  ['solar', 'Solar schemes & community services'],
  ['welfare', 'Member welfare'],
  ['rates', 'Interest rates'],
  ['calculator', 'Calculators'],
  ['schemes', 'Special schemes'],
  ['more', 'Other services'],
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
          {CHIPS.map(([id, name]) => (
            <a key={id} href={`#${id}`} className="chip">
              {name}
            </a>
          ))}
        </nav>
      </PageHead>

      <ServicesStory />

      <section id="service-lists" className="section">
        <div className="container service-lists">
          {LISTS.map((l) => (
            <article key={l.en} className={`service${l.wide ? ' service--wide' : ''}`}>
              <span className="service__icon">
                <Icon name={l.icon} size={34} />
              </span>
              <div className="service__body">
                <h2 className="service__title">
                  <Ml className="service__ml">{l.ml}</Ml>
                  <span>{l.en}</span>
                </h2>
                <ul className="service__points">
                  {l.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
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
                    {'link' in o ? (
                      <Link className="more-card__call" to={o.link}>
                        <Icon name="ev" size={17} />
                        <span>
                          Station details
                          <small>Charging, app, photos</small>
                        </span>
                      </Link>
                    ) : o.phone ? (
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
        </div>
      </section>
      <ContactBand />
    </>
  )
}

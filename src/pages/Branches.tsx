import { Link } from 'react-router'
import ContactBand from '../components/ContactBand'
import Icon from '../components/Icon'
import { PageHead } from '../components/Layout'
import { Ml, Placeholder } from '../components/bits'
import { BANK, BRANCHES, telHref } from '../data/site'
import { useScrollReveal } from '../lib/useScrollReveal'

const mapsLink = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`

export default function Branches() {
  useScrollReveal()
  return (
    <>
      <PageHead ml="ഞങ്ങളുടെ ശാഖകൾ" en="Our branches" lead={<p>{BANK.branches} branches serving the community across the region.</p>} />
      <section className="section">
        <div className="container">
          <ol className="branches">
            {BRANCHES.map((b, i) => (
              <li key={i} className={`branch ${b.placeholder ? 'is-placeholder' : ''}`}>
                <span className="branch__no" aria-hidden="true">
                  {i + 1}
                </span>
                <div className="branch__body">
                  <h2 className="branch__name">
                    {b.name} {b.nameMl && <Ml className="branch__ml">{b.nameMl}</Ml>}
                  </h2>
                  {b.placeholder ? (
                    <Placeholder>{b.address}</Placeholder>
                  ) : (
                    <p className="branch__line">
                      <Icon name="pin" size={18} />
                      <span>
                        {b.address}
                        {i > 0 && (
                          <>
                            {', '}
                            <Placeholder inline>Full address</Placeholder>
                          </>
                        )}
                      </span>
                    </p>
                  )}
                  {b.phone && (
                    <p className="branch__line">
                      <Icon name="phone" size={18} /> <a href={telHref(b.phone)}>{b.phone}</a>
                    </p>
                  )}
                  <p className="branch__line">
                    <Icon name="clock" size={18} /> <Placeholder inline>Working hours</Placeholder>
                  </p>
                  {b.name === 'Lakkidi' && (
                    <p className="branch__line">
                      <Icon name="bolt" size={18} />
                      <span>
                        The bank’s <Link to="/ev-charging">EV charging station</Link> is behind this branch.
                      </span>
                    </p>
                  )}
                  {!b.placeholder && (
                    <a className="link-more" href={mapsLink(`${BANK.nameEn} ${b.address}`)} target="_blank" rel="noopener noreferrer">
                      Open in Google Maps
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <ContactBand />
    </>
  )
}

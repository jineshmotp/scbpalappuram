import { Link } from 'react-router'
import { BANK, NAV } from '../data/site'
import Icon from './Icon'
import { Ml, Seal } from './bits'

const YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Seal size={60} />
          <div>
            <Ml as="p" className="footer__ml">{BANK.nameMl}</Ml>
            <p className="footer__en">{BANK.nameEn}</p>
            <p className="footer__meta">
              Estd. {BANK.established}, Ltd. No: {BANK.licence}
              <br />
              {BANK.grade}
            </p>
          </div>
        </div>

        <nav aria-label="Footer">
          <h2 className="footer__h">Pages</h2>
          <ul className="footer__links">
            {NAV.map((n) => (
              <li key={n.to}>
                <Link to={n.to}>{n.en}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="footer__h">Contact</h2>
          <ul className="footer__contact">
            <li>
              <Icon name="pin" size={18} /> {BANK.place}, {BANK.district}, {BANK.state}
            </li>
            <li>
              <Icon name="phone" size={18} /> <a href={BANK.phoneHref}>{BANK.phone}</a>
            </li>
            <li>
              <Icon name="whatsapp" size={18} />{' '}
              <a href={BANK.whatsappHref} target="_blank" rel="noopener noreferrer">
                {BANK.whatsapp}
              </a>
            </li>
            <li>
              <Icon name="mail" size={18} /> <a href={`mailto:${BANK.email}`}>{BANK.email}</a>
            </li>
            <li>
              <Icon name="bolt" size={18} /> EV charging: open 24x7, Lakkidi Koottupatha
            </li>
          </ul>
        </div>
      </div>
      <div className="container footer__base">
        <span>
          © {YEAR} {BANK.nameEn}, {BANK.place}
        </span>
        <Ml>
          {BANK.placeMl}, {BANK.districtMl}
        </Ml>
      </div>
    </footer>
  )
}

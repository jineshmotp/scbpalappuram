import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router'
import { BANK, NAV } from '../data/site'
import Icon from './Icon'
import { Ml, Seal } from './bits'
import { Link, NavLink } from './PageLink'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  const [lastPath, setLastPath] = useState(pathname)
  if (lastPath !== pathname) {
    setLastPath(pathname)
    setOpen(false)
  }
  const headerRef = useRef<HTMLElement>(null)


  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (open && headerRef.current) {
      headerRef.current.style.setProperty('--drawer-top', `${headerRef.current.getBoundingClientRect().bottom}px`)
    }
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header ref={headerRef} className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="utility">
        <div className="container utility__row">
          <span className="utility__item">
            <Icon name="pin" size={16} /> {BANK.place}, {BANK.district}
          </span>
          <a className="utility__item" href={BANK.phoneHref}>
            <Icon name="phone" size={16} /> {BANK.phone}
          </a>
          <a className="utility__item" href={BANK.whatsappHref} target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" size={16} /> {BANK.whatsapp}
          </a>
        </div>
      </div>

      <div className="container masthead">
        <Link to="/" className="brand" aria-label={`${BANK.nameEn}, home`}>
          <Seal size={52} />
          <span className="brand__text">
            <Ml className="brand__ml">{BANK.nameMl}</Ml>
            <span className="brand__en">{BANK.nameEn}</span>
            <span className="brand__meta">
              {BANK.place} · Ltd. No: {BANK.licence}
            </span>
          </span>
        </Link>

        <nav className="nav" aria-label="Main">
          <ul>
            {NAV.map((n) => (
              <li key={n.to}>
                <NavLink to={n.to} end={n.to === '/'} className="nav__link">
                  {n.en}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <button className="menu-btn" aria-expanded={open} aria-controls="drawer" onClick={() => setOpen((o) => !o)}>
          <Icon name={open ? 'close' : 'menu'} size={26} />
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
        </button>
      </div>

      <div id="drawer" className={`drawer ${open ? 'is-open' : ''}`} hidden={!open}>
        <nav aria-label="Mobile">
          <ul>
            {NAV.map((n) => (
              <li key={n.to}>
                <NavLink to={n.to} end={n.to === '/'} className="drawer__link">
                  <span>{n.en}</span>
                  <Ml className="drawer__ml">{n.ml}</Ml>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="drawer__contact">
          <a className="btn btn--solid" href={BANK.phoneHref}>
            <Icon name="phone" size={18} /> Call {BANK.phone}
          </a>
          <a className="btn btn--outline" href={BANK.whatsappHref} target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" size={18} /> WhatsApp
          </a>
        </div>
      </div>
    </header>
  )
}

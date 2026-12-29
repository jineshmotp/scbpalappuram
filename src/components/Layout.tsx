import { useEffect, useLayoutEffect, useRef, type ReactNode } from 'react'
import { Outlet, useLocation } from 'react-router'
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from '../lib/gsap'
import { Ml } from './bits'
import ChatBot from './ChatBot'
import Footer from './Footer'
import Header from './Header'

function useRouteReset() {
  const { pathname, hash } = useLocation()
  // Layout effect: the page must already be at its place when the page transition takes its picture.
  useLayoutEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0)
      return
    }
    // Pages are lazy-loaded, so the target may not be in the page yet: wait for it (up to 3 s).
    const id = decodeURIComponent(hash.slice(1))
    const go = () => {
      const el = document.getElementById(id)
      if (el) el.scrollIntoView({ block: 'start' })
      return !!el
    }
    if (go()) return
    window.scrollTo(0, 0)
    const mo = new MutationObserver(() => {
      if (go()) {
        mo.disconnect()
        // once more after images above it have taken their space
        window.setTimeout(go, 350)
      }
    })
    mo.observe(document.body, { childList: true, subtree: true })
    const stop = window.setTimeout(() => mo.disconnect(), 3000)
    return () => {
      mo.disconnect()
      window.clearTimeout(stop)
    }
  }, [pathname, hash])
  useEffect(() => {
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
  }, [pathname])
}

/** Remembers where the visitor pressed: the next page opens from that point (--vx, --vy, --vr in global.css). */
function usePressPoint() {
  useEffect(() => {
    const set = (x: number, y: number) => {
      const s = document.documentElement.style
      s.setProperty('--vx', `${x}px`)
      s.setProperty('--vy', `${y}px`)
      // just far enough to reach the furthest corner, so the ring stays in view for the whole move
      s.setProperty('--vr', `${Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y)) + 12}px`)
    }
    const middle = () => set(window.innerWidth / 2, window.innerHeight / 2)
    // keyboard "clicks" have no position (0, 0): use the middle of the link itself
    const onClick = (e: MouseEvent) => {
      if (e.clientX || e.clientY) return set(e.clientX, e.clientY)
      const r = (e.target as Element).getBoundingClientRect?.()
      if (r) set(r.left + r.width / 2, r.top + r.height / 2)
      else middle()
    }
    window.addEventListener('click', onClick, true)
    window.addEventListener('popstate', middle, true)
    return () => {
      window.removeEventListener('click', onClick, true)
      window.removeEventListener('popstate', middle, true)
    }
  }, [])
}

export default function Layout() {
  useRouteReset()
  usePressPoint()
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <ChatBot />
      <div className="page-ring" aria-hidden="true" />
    </>
  )
}

/** Shared heading for inner pages: Malayalam title with English below; one short intro moment. */
export function PageHead({ ml, en, lead, children }: { ml: string; en: string; lead?: ReactNode; children?: ReactNode }) {
  const root = useRef<HTMLElement>(null)
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        gsap
          .timeline({ defaults: { ease: 'power3.out' } })
          .from('.page-head__ml', { yPercent: 60, autoAlpha: 0, duration: 0.8 })
          .from('.page-head__en, .page-head__lead', { y: 14, autoAlpha: 0, duration: 0.6, stagger: 0.08 }, '-=0.5')
          .from('.page-head__rule', { scaleX: 0, transformOrigin: 'left center', duration: 0.9 }, '-=0.5')
      })
      return () => mm.revert()
    },
    { scope: root },
  )
  return (
    <section ref={root} className="page-head">
      <div className="container page-head__inner">
        <Ml as="h1" className="page-head__ml">
          {ml}
        </Ml>
        <p className="page-head__en">{en}</p>
        <span className="page-head__rule" aria-hidden="true" />
        {lead && <div className="page-head__lead">{lead}</div>}
        {children}
      </div>
    </section>
  )
}

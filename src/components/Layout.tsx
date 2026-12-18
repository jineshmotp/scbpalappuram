import { Suspense, useEffect, useRef, type ReactNode } from 'react'
import { Outlet, useLocation } from 'react-router'
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from '../lib/gsap'
import { Ml } from './bits'
import ChatBot from './ChatBot'
import Footer from './Footer'
import Header from './Header'

function useRouteReset() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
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

export default function Layout() {
  useRouteReset()
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Suspense fallback={<div className="page-loading" aria-busy="true" />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <ChatBot />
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

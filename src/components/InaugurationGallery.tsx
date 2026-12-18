import { useCallback, useEffect, useRef, useState } from 'react'
import { INAUGURATION_PHOTOS } from '../data/site'
import { Ml } from './bits'

const PHOTOS = INAUGURATION_PHOTOS
// The grid opens with the lead photo and 8 more (four even rows); the rest come in with "Show all photos".
const FIRST = 9
const url = (src: string) => `${import.meta.env.BASE_URL}${src}`

/** Photos from the EV charging station inauguration. Click a photo to open it in a full-screen viewer. */
export default function InaugurationGallery({ as: H = 'h2' }: { as?: 'h2' | 'h3' }) {
  const [open, setOpen] = useState<number | null>(null)
  const [all, setAll] = useState(false)
  const more = useRef<HTMLUListElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLButtonElement | null>(null)
  const touchX = useRef<number | null>(null)

  const show = (i: number, el: HTMLButtonElement) => {
    opener.current = el
    setOpen(i)
  }
  const close = useCallback(() => setOpen(null), [])
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + PHOTOS.length) % PHOTOS.length)), [])

  useEffect(() => {
    const d = dialog.current
    if (!d) return
    if (open !== null && !d.open) d.showModal()
    if (open === null && d.open) {
      d.close()
      opener.current?.focus()
    }
  }, [open])

  useEffect(() => {
    if (open === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    document.addEventListener('keydown', onKey)
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.documentElement.style.overflow = ''
    }
  }, [open, step])

  const cur = open === null ? null : PHOTOS[open]

  return (
    <div className="inaug">
      <div className="inaug__head">
        <H className="h2">
          Inauguration <Ml className="h2__ml">ഉദ്ഘാടനം</Ml>
        </H>
        <p className="inaug__lead">Shri K. Premkumar, MLA for Ottapalam, opened the station on Saturday, 12 December 2026.</p>
      </div>
      <ul ref={more} className="inaug__grid">
        {(all ? PHOTOS : PHOTOS.slice(0, FIRST)).map((p, i) => (
          <li key={p.src} className={`inaug__item${i === 0 ? ' inaug__item--lead' : ''}${i >= FIRST ? ' inaug__item--more' : ''}`}>
            <button type="button" className="inaug__btn" onClick={(e) => show(i, e.currentTarget)} aria-label={`Open photo ${i + 1} of ${PHOTOS.length}: ${p.caption}`}>
              <img src={url(p.src)} width={1200} height={800} loading="lazy" decoding="async" alt="" />
              <span className="inaug__cap">
                <Ml className="inaug__ml">{p.ml}</Ml>
                {p.caption}
              </span>
              <span className="inaug__zoom" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                </svg>
              </span>
            </button>
          </li>
        ))}
      </ul>
      {PHOTOS.length > FIRST && (
        <div className="inaug__more">
          <button
            type="button"
            className="btn btn--outline"
            aria-expanded={all}
            onClick={() => {
              setAll((v) => !v)
              if (all) more.current?.scrollIntoView({ block: 'start', behavior: 'smooth' })
            }}
          >
            {all ? 'Show fewer photos' : `Show all ${PHOTOS.length} photos`}
          </button>
        </div>
      )}

      <dialog
        ref={dialog}
        className="lightbox"
        aria-label="Inauguration photos"
        onCancel={(e) => {
          e.preventDefault()
          close()
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) close()
        }}
      >
        {cur && open !== null && (
          <div
            className="lightbox__stage"
            onClick={(e) => {
              if (e.target === e.currentTarget) close()
            }}
            onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchX.current === null) return
              const dx = e.changedTouches[0].clientX - touchX.current
              if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1)
              touchX.current = null
            }}
          >
            <figure className="lightbox__fig">
              <img key={cur.src} src={url(cur.src)} alt={cur.caption} />
              <figcaption>
                <span className="lightbox__count">
                  {open + 1} / {PHOTOS.length}
                </span>
                <Ml className="inaug__ml">{cur.ml}</Ml>
                {cur.caption}
              </figcaption>
            </figure>
            <button type="button" className="lightbox__nav lightbox__nav--prev" onClick={() => step(-1)} aria-label="Previous photo">
              ‹
            </button>
            <button type="button" className="lightbox__nav lightbox__nav--next" onClick={() => step(1)} aria-label="Next photo">
              ›
            </button>
            <button type="button" className="lightbox__close" onClick={close} aria-label="Close photos" autoFocus>
              ×
            </button>
            <div className="lightbox__thumbs">
              {PHOTOS.map((p, i) => (
                <button key={p.src} type="button" aria-label={`Photo ${i + 1}`} aria-current={i === open} onClick={() => setOpen(i)}>
                  <img src={url(p.src)} alt="" />
                </button>
              ))}
            </div>
          </div>
        )}
      </dialog>
    </div>
  )
}

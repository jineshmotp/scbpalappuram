import { useEffect, useRef, type RefObject } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { BRANCHES } from '../data/site'
import { MOTION_OK } from '../lib/gsap'
import { STORY_OK } from '../lib/useStoryScroll'

/** Puts the travelling pin `f` (0–1) of the way from one branch to another. */
export type Travel = (from: number, to: number, f: number) => void

const short = (name: string) => name.replace(/ \(.*\)$/, '')
const LOGO = `${import.meta.env.BASE_URL}images/logo-interim.png`

// A map pin with the bank's logo in it; the branch shown is larger and wine-red.
const pin = (i: number, on: boolean) =>
  L.divIcon({
    className: `lmap-pin${on ? ' is-active' : ''}${i === 0 ? ' is-ho' : ''}`,
    html: `<span class="lmap-pin__in"><span class="lmap-pin__body"><img src="${LOGO}" alt="" /></span><span class="lmap-pin__tip"></span></span>`,
    iconSize: on ? [54, 66] : [40, 50],
    iconAnchor: on ? [27, 66] : [20, 50],
    tooltipAnchor: on ? [0, -66] : [0, -50],
  })

/**
 * Map of all the branches, each marked with the bank's logo. The chosen branch gets the large pin and its
 * name, and the map glides to it. In the scroll story one large pin travels between them instead, the map under it. Clicking a pin chooses that branch.
 */
export default function BranchLeaflet({ active, onPick, travelRef, placeRef }: {
  active: number
  onPick: (i: number) => void
  travelRef: RefObject<Travel | null>
  placeRef: RefObject<Parameters<Travel>>
}) {
  const box = useRef<HTMLDivElement>(null)
  const map = useRef<L.Map | null>(null)
  const markers = useRef<L.Marker[]>([])
  const pick = useRef(onPick)
  const first = useRef(true)
  useEffect(() => {
    pick.current = onPick
  })

  useEffect(() => {
    if (!box.current) return
    const m = L.map(box.current, {
      center: BRANCHES[0].geo,
      zoom: 14,
      scrollWheelZoom: false,
      // on touch screens a finger on the map scrolls the page; the + and - buttons still zoom
      dragging: !L.Browser.mobile,
      zoomControl: false,
      attributionControl: true,
    })
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      className: 'lmap-tiles',
      keepBuffer: 4,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(m)
    markers.current = BRANCHES.map((b, i) =>
      L.marker(b.geo, { icon: pin(i, false), title: short(b.name), keyboard: true, riseOnHover: true })
        .on('click', () => pick.current(i))
        .bindTooltip(short(b.name), { direction: 'top', className: 'lmap-tip', offset: [0, -4] })
        .addTo(m),
    )
    // show every branch first, so the spread is clear
    m.fitBounds(L.latLngBounds(BRANCHES.map((b) => b.geo)), { padding: [50, 50], animate: false })
    map.current = m

    const story = window.matchMedia(STORY_OK)
    // in the wide story the open card stands on the left
    L.control.zoom({ position: story.matches && window.innerWidth >= 1100 ? 'topright' : 'topleft' }).addTo(m)
    let carried: L.Marker | null = null
    let line: L.Polyline | null = null
    const run: Travel = (from, to, f) => {
      if (!carried) return
      const a = BRANCHES[from].geo
      const b = BRANCHES[to].geo
      const at: [number, number] = [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]
      const lift = Math.sin(Math.PI * f) // off the map while it travels
      carried.setLatLng(at)
      carried.getElement()?.style.setProperty('--lift', lift.toFixed(3))
      // the branch it stands on hides its own small pin
      markers.current.forEach((mk, i) => mk.setOpacity(i === (f < 0.5 ? from : to) && lift < 0.15 ? 0 : 1))
      // the map slides under the pin; on wide screens it stays clear of the open card on the left
      const size = m.getSize()
      const p = m.latLngToContainerPoint(at)
      m.panBy([Math.round(p.x - size.x * (size.x > 700 ? 0.58 : 0.5)), Math.round(p.y - size.y * 0.62)], { animate: false })
    }
    const setUp = () => {
      carried?.remove()
      line?.remove()
      carried = line = null
      travelRef.current = null
      if (!story.matches) return
      m.setView(BRANCHES[0].geo, 14, { animate: false })
      line = L.polyline(BRANCHES.map((b) => b.geo), { className: 'lmap-thread', interactive: false }).addTo(m)
      carried = L.marker(BRANCHES[0].geo, { icon: pin(-1, true), interactive: false, keyboard: false, zIndexOffset: 2000 }).addTo(m)
      travelRef.current = run
      run(...placeRef.current)
    }
    setUp()
    story.addEventListener('change', setUp)
    // the map's box changes size with the window
    const ro = new ResizeObserver(() => {
      m.invalidateSize({ pan: false })
      travelRef.current?.(...placeRef.current)
    })
    ro.observe(box.current)
    return () => {
      story.removeEventListener('change', setUp)
      ro.disconnect()
      travelRef.current = null
      m.remove()
      map.current = null
    }
  }, [travelRef, placeRef])

  useEffect(() => {
    const m = map.current
    if (!m) return
    markers.current.forEach((mk, i) => {
      const on = i === active
      mk.setIcon(pin(i, on && !travelRef.current))
      mk.setZIndexOffset(on ? 1000 : 0)
      if (on) mk.openTooltip()
      else mk.closeTooltip()
    })
    if (travelRef.current) return
    // on first show keep the view of all branches; move only when a branch is chosen
    if (first.current) {
      first.current = false
      return
    }
    const motion = window.matchMedia(MOTION_OK).matches
    const target = BRANCHES[active].geo
    if (motion) m.flyTo(target, 15, { duration: 1.1 })
    else m.setView(target, 15)
  }, [active, travelRef])

  return <div ref={box} className="lmap" role="region" aria-label="Map of the bank's branches" />
}

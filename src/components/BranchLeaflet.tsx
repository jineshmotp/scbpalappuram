import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { BRANCHES } from '../data/site'
import { MOTION_OK } from '../lib/gsap'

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
 * name, and the map glides to it. Clicking a pin chooses that branch.
 */
export default function BranchLeaflet({ active, onPick }: { active: number; onPick: (i: number) => void }) {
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
      zoomControl: true,
      attributionControl: true,
    })
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      className: 'lmap-tiles',
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(m)
    markers.current = BRANCHES.map((b, i) =>
      L.marker(b.geo, { icon: pin(i, false), title: short(b.name), keyboard: true, riseOnHover: true })
        .on('click', () => pick.current(i))
        .bindTooltip(short(b.name), { direction: 'top', className: 'lmap-tip', offset: [0, -4] })
        .addTo(m),
    )
    // show every branch first, so the spread is clear
    m.fitBounds(L.latLngBounds(BRANCHES.map((b) => b.geo)), { padding: [50, 50] })
    map.current = m
    return () => {
      m.remove()
      map.current = null
    }
  }, [])

  useEffect(() => {
    const m = map.current
    if (!m) return
    markers.current.forEach((mk, i) => {
      const on = i === active
      mk.setIcon(pin(i, on))
      mk.setZIndexOffset(on ? 1000 : 0)
      if (on) mk.openTooltip()
      else mk.closeTooltip()
    })
    // on first show keep the view of all branches; move only when a branch is chosen
    if (first.current) {
      first.current = false
      return
    }
    const motion = window.matchMedia(MOTION_OK).matches
    const target = BRANCHES[active].geo
    if (motion) m.flyTo(target, 15, { duration: 1.1 })
    else m.setView(target, 15)
  }, [active])

  return <div ref={box} className="lmap" role="region" aria-label="Map of the bank's branches" />
}

import { useEffect, useState } from 'react'
import { openState, type Hours } from '../data/site'

/** Live "Open now / Closed" badge from a branch's hours (India time); refreshes every minute. */
export default function OpenBadge({ hours }: { hours: Hours }) {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 60_000)
    return () => window.clearInterval(id)
  }, [])
  const s = openState(hours, now)
  return (
    <span className={`open-badge ${s.open ? 'is-open' : 'is-closed'}`}>
      <span className="open-badge__dot" aria-hidden="true" />
      {s.label}
    </span>
  )
}

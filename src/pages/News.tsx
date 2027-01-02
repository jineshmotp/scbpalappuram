import { useState } from 'react'
import { PageHead } from '../components/Layout'
import NewsCard from '../components/NewsCard'
import Thread from '../components/Thread'
import { NEWS } from '../data/site'
import { useScrollReveal } from '../lib/useScrollReveal'

const FILTERS = ['All', 'News', 'Event'] as const

export default function News() {
  useScrollReveal()
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All')
  const items = NEWS.filter((n) => filter === 'All' || n.kind === filter)

  return (
    <>
      <PageHead ml="വാർത്തകളും പരിപാടികളും" en="News & events" lead={<p>Announcements, notices and events from the bank.</p>} />
      <section className="section">
        <div className="container">
          <div className="tabs" role="group" aria-label="Filter news">
            {FILTERS.map((f) => (
              <button key={f} type="button" className="chip" aria-pressed={filter === f} onClick={() => setFilter(f)}>
                {f === 'Event' ? 'Events' : f}
              </button>
            ))}
          </div>
          <Thread lead="light">
            <div className="news-list">
              {items.map((n, i) => (
                <NewsCard key={`${filter}-${i}`} item={n} wide as="h2" />
              ))}
            </div>
          </Thread>
        </div>
      </section>
    </>
  )
}

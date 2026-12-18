import { Link } from 'react-router'
import type { NewsItem } from '../data/site'
import Icon from './Icon'
import { Ml, Placeholder } from './bits'

// short: title, date and link only (Home teaser), so the full story lives on the News page
export default function NewsCard({ item, wide, short, as: H = 'h3' }: { item: NewsItem; wide?: boolean; short?: boolean; as?: 'h2' | 'h3' }) {
  return (
    <article className={`news-card ${item.link ? 'news-card--link' : ''} ${wide ? 'news-card--wide' : ''} ${item.placeholder ? '' : 'news-card--real'} ${item.image ? 'news-card--img' : ''}`}>
      {item.image && (
        <figure className={`news-card__media${item.poster ? ' news-card__media--poster' : ''}`}>
          <img src={`${import.meta.env.BASE_URL}${item.image}`} loading="lazy" decoding="async" alt="" />
        </figure>
      )}
      <span className="news-card__kind">{item.kind}</span>
      <H className="news-card__title">{item.title}</H>
      {item.titleMl && <Ml as="p" className="news-card__ml">{item.titleMl}</Ml>}
      <p className="news-card__date">
        <Icon name="calendar" size={16} /> {item.date}
      </p>
      {short ? null : item.placeholder ? <Placeholder>{item.body}</Placeholder> : <p className="news-card__body">{item.body}</p>}
      {item.link && (
        <Link to={item.link.to} className="news-card__go">
          {item.link.label}
          <Icon name="arrow" size={16} />
          <span className="sr-only">: {item.title}</span>
        </Link>
      )}
    </article>
  )
}

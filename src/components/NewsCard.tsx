import type { NewsItem } from '../data/site'
import Icon from './Icon'
import { Ml, Placeholder } from './bits'

export default function NewsCard({ item, wide, as: H = 'h3' }: { item: NewsItem; wide?: boolean; as?: 'h2' | 'h3' }) {
  return (
    <article className={`news-card ${wide ? 'news-card--wide' : ''} ${item.placeholder ? '' : 'news-card--real'}`}>
      <span className="news-card__kind">{item.kind}</span>
      <H className="news-card__title">{item.title}</H>
      {item.titleMl && <Ml as="p" className="news-card__ml">{item.titleMl}</Ml>}
      <p className="news-card__date">
        <Icon name="calendar" size={16} /> {item.date}
      </p>
      {item.placeholder ? <Placeholder>{item.body}</Placeholder> : <p className="news-card__body">{item.body}</p>}
    </article>
  )
}

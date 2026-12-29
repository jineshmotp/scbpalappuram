import { Link } from '../components/PageLink'
import { PageHead } from '../components/Layout'

export default function NotFound() {
  return (
    <PageHead ml="പേജ് കണ്ടെത്തിയില്ല" en="Page not found" lead={<p>This page does not exist. Go back to the home page to find what you need.</p>}>
      <p>
        <Link to="/" className="btn btn--solid">
          Go to the home page
        </Link>
      </p>
    </PageHead>
  )
}

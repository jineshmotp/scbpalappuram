import { createBrowserRouter, type RouteObject } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import Layout from './components/Layout'
// Home is the landing page: bundled eagerly so the hero paints without waiting for a second chunk
import Home from './pages/Home'

const PAGES = {
  about: () => import('./pages/About'),
  services: () => import('./pages/Services'),
  branches: () => import('./pages/Branches'),
  'ev-charging': () => import('./pages/EvCharging'),
  news: () => import('./pages/News'),
  contact: () => import('./pages/Contact'),
  '*': () => import('./pages/NotFound'),
}

const Loading = () => <div className="page-loading" aria-busy="true" />

// Route-level lazy: the router waits for the next page's code, so a page transition never opens onto a blank page.
const pages: RouteObject[] = Object.entries(PAGES).map(([path, load]) => ({
  path,
  lazy: async () => ({ Component: (await load()).default }),
  HydrateFallback: Loading,
}))

const router = createBrowserRouter(
  [{ element: <Layout />, children: [{ index: true, element: <Home /> }, ...pages] }],
  { basename: import.meta.env.BASE_URL.replace(/\/$/, '') || '/' },
)

// Fetch the other pages once this one has settled, so a tab opens at once when it is pressed.
window.addEventListener('load', () => {
  window.setTimeout(() => Object.values(PAGES).forEach((load) => load().catch(() => {})), 2500)
})

export default function App() {
  return <RouterProvider router={router} />
}

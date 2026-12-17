// After `vite build`: give every route its own dist/<route>/index.html so static hosts
// (GitHub Pages) answer direct visits with HTTP 200 instead of the 404.html fallback.
// Keep this list in step with the routes in src/App.tsx.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs'

const ROUTES = ['about', 'services', 'branches', 'ev-charging', 'news', 'contact']
const html = readFileSync('dist/index.html')
for (const r of ROUTES) {
  mkdirSync(`dist/${r}`, { recursive: true })
  copyFileSync('dist/index.html', `dist/${r}/index.html`)
}
copyFileSync('dist/index.html', 'dist/404.html') // unknown URLs still load the app (NotFound page)
console.log(`static routes: / + ${ROUTES.join(', ')} (${html.length} bytes each) and 404.html`)

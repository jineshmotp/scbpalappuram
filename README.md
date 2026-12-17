# Sreeramakrishna Service Cooperative Bank, Palappuram — website

Responsive bilingual (Malayalam + English) website for SRKSCB, Palappuram, Palakkad, Kerala.
Vite + React + TypeScript, react-router, GSAP (ScrollTrigger, DrawSVG, `@gsap/react` `useGSAP`) and React Bits components.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build into dist/
npm run preview    # serve the built site locally
```

Needs Node 20+.

## Pages

| Route | Page |
| --- | --- |
| `/` | Home: hero, services strip, facts, about, branches, key services, solar → EV story, news, contact |
| `/about` | About us: story, facts, timeline, management, achievements |
| `/services` | Banking services: savings, deposits, loans, membership, solar schemes, EV |
| `/branches` | Our 5 branches |
| `/ev-charging` | 60 kW solar EV fast charging, 24 hours |
| `/news` | News & events (filterable) |
| `/contact` | Phone, WhatsApp, address, map link |

## Where things live

- `src/data/site.ts`: **all bank facts, branches and news in one file.** Edit here first.
- `src/pages/*`: one file per page (each lazy-loaded).
- `src/components/SolarScene.tsx`: the animated solar-canopy → charger → car illustration.
- `src/components/reactbits/`: React Bits components (CountUp, SpotlightCard), MIT + Commons Clause.
- `src/styles/global.css`: design tokens (colours, fonts) at the top, then styles by section. The whole palette is one token block at the top: logo maroon (`--brand` scale), warm white / cream neutrals, charcoal text and kasavu gold used sparingly. No green outside the logo itself.
- `screenshots/`: desktop (1440 px) and mobile (375 px) full-page captures.

## Content sources

- The user's homepage concept (`reference_home_ui.webp`).
- The bank's EV-station inauguration brochure (`brochure_inside.jpg`, `brochure_outside.jpg`, Dec 2026). From it: Class 1 Special Grade Bank (Ottapalam taluk), Ltd. No P 580, Palappuram P.O., email, social handles, the 4 branch names and phones, President / Vice President / Secretary, EV station location, charger and partners, and the inauguration news item. The station photo `public/images/ev-station.jpg` is cropped from the brochure.
- "Years of service" is calculated from 1941 (85 in 2026, matching the brochure).

## Content still needed from the bank

Everything shown with a dashed gold **Placeholder** box, plus:

- The bank's original logo file (vector or high-resolution). The site uses an interim crop from the sample UI: replace `public/images/logo-interim.png` and `public/favicon-logo.png`.
- Internet Banking URL (`internetBankingUrl` in `src/data/site.ts`).
- Full street addresses and working hours of all branches; PIN code.
- Other board members' names, and photos of the management.
- History milestones; awards.
- Service details: account types, deposit schemes, loan types, interest rates, eligibility, membership rules, solar schemes.
- EV station: how to start a session, payment method, tariff, connector types. Also confirm the station is solar powered: the brief says so, the brochure does not.
- More news and events; Facebook and Instagram page links (only the names are known).
- Higher-resolution station photos (the brochure crop is 744 px wide).

## Notes

- Fonts are self-hosted (Anek Malayalam + Anek Latin via Fontsource); no Google Fonts requests.
- All motion respects `prefers-reduced-motion` (GSAP `matchMedia`); Malayalam is never split per character, so conjuncts render correctly.
- Project-level Claude skills are in `.claude/skills` (frontend-design, GSAP, React Bits). `.claude/` is gitignored and must stay on this Mac.

## Hosting (free, GitHub Pages)

Every push to `main` on https://github.com/jineshmotp/scbpalappuram builds and publishes the site with `.github/workflows/pages.yml` at https://jineshmotp.github.io/scbpalappuram/.
The workflow pushes the built site to the `gh-pages` branch, which GitHub Pages serves.
The build sets `BASE_PATH=/scbpalappuram/`; local `npm run dev` still runs at `/`.

## Content added from the bank's notices (Dec 2026)

- Branch landlines and opening hours, with a live open / closed badge (India time; Sunday is treated as closed until the bank confirms).
- Fixed deposit rates (Cooperation Department circular 9/2025, as published by the bank) with senior-citizen rates, FD and loan EMI calculators.
- Kudumbathinu Oru Karuthal scheme, safe deposit lockers, gold loans, Neethi Medicals and the fertiliser depot.
- Team photos (86th AGM, 10 October 2026) and real news: EV inauguration, AGM, 2025 deposit campaign, Onam 2024 markets.

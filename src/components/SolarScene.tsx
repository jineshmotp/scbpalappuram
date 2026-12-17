import { useRef } from 'react'
import { gsap, MOTION_OK, useGSAP } from '../lib/gsap'

/**
 * Colours follow the palette tokens in global.css (maroon ink panel, cream line art, kasavu gold energy).
 * Illustration of the bank's solar canopy EV station: sunlight → panels → charger → car.
 * The gold "energy line" draws itself on load (GSAP DrawSVG), then keeps flowing.
 * Stays fully drawn and still for prefers-reduced-motion.
 */
export default function SolarScene({ delay = 0.4, className = '' }: { delay?: number; className?: string }) {
  const root = useRef<SVGSVGElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        gsap.to('.rays', { rotation: 360, svgOrigin: '104 92', duration: 60, ease: 'none', repeat: -1 })

        const tl = gsap.timeline({ delay, defaults: { ease: 'power2.out' } })
        tl.from('.sun', { scale: 0.4, autoAlpha: 0, svgOrigin: '104 92', duration: 0.9 })
          .from('.canopy-panel', { autoAlpha: 0, y: -14, duration: 0.7 }, '-=0.4')
          .from('.grid-line', { drawSVG: 0, duration: 0.5, stagger: 0.04 }, '-=0.3')
          .from('.energy', { drawSVG: 0, duration: 0.9, stagger: 0.75, ease: 'power1.inOut' })
          .from('.car', { x: 40, autoAlpha: 0, duration: 0.8 }, '-=1.2')
          .set('.flow', { autoAlpha: 1 })
          .to('.flow', { strokeDashoffset: -40, duration: 1.4, ease: 'none', repeat: -1 })
        gsap.to('.led', { opacity: 0.35, duration: 0.9, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: delay + 2.5 })
      })
      return () => mm.revert()
    },
    { scope: root },
  )

  const rays = Array.from({ length: 12 }, (_, i) => {
    const a = (i * Math.PI) / 6
    return { x1: 104 + Math.cos(a) * 46, y1: 92 + Math.sin(a) * 46, x2: 104 + Math.cos(a) * 58, y2: 92 + Math.sin(a) * 58 }
  })
  // panel grid between the top edge (176,150)→(504,110) and bottom edge (206,196)→(534,152)
  const cols = [1, 2, 3, 4, 5].map((i) => ({
    x1: 176 + (328 * i) / 6,
    y1: 150 - (40 * i) / 6,
    x2: 206 + (328 * i) / 6,
    y2: 196 - (44 * i) / 6,
  }))

  return (
    <svg ref={root} className={`solar-scene ${className}`} viewBox="0 0 580 420" role="img" aria-label="Solar canopy EV charging station: sunlight powers the panels, which charge an electric car">
      <defs>
        <radialGradient id="sunGlow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#E2C27A" stopOpacity="0.55" />
          <stop offset="1" stopColor="#E2C27A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="panelFill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4a2a2e" />
          <stop offset="1" stopColor="#211417" />
        </linearGradient>
      </defs>

      <g className="sun">
        <circle cx="104" cy="92" r="84" fill="url(#sunGlow)" />
        <circle cx="104" cy="92" r="32" fill="#D6AE58" />
        <g className="rays" stroke="#D6AE58" strokeWidth="3" strokeLinecap="round">
          {rays.map((r, i) => (
            <line key={i} {...r} />
          ))}
        </g>
      </g>

      {/* ground */}
      <path d="M30 374H556" stroke="rgba(255,255,255,.22)" strokeWidth="2" />
      <path d="M60 390H520" stroke="rgba(255,255,255,.1)" strokeWidth="2" strokeDasharray="2 10" />

      {/* canopy */}
      <rect x="238" y="192" width="10" height="182" rx="2" fill="#EADBD2" />
      <rect x="478" y="156" width="10" height="218" rx="2" fill="#EADBD2" />
      <g className="canopy-panel">
        <polygon points="176,150 504,110 534,152 206,196" fill="url(#panelFill)" stroke="#F1E4DC" strokeWidth="2" strokeLinejoin="round" />
        <path d="M206 196 534 152" stroke="#FBF3EC" strokeWidth="7" strokeLinecap="round" />
      </g>
      <g stroke="rgba(251,243,236,.5)" strokeWidth="1.2">
        {cols.map((c, i) => (
          <line key={i} className="grid-line" {...c} />
        ))}
        <line className="grid-line" x1="191" y1="173" x2="519" y2="131" />
      </g>

      {/* charger */}
      <rect x="306" y="262" width="56" height="112" rx="9" fill="#FBF3EC" />
      <rect x="316" y="276" width="36" height="24" rx="4" fill="#5A0F18" />
      <path d="m336 280-6 9h7l-5 8" stroke="#D6AE58" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle className="led" cx="334" cy="318" r="5" fill="#E8C56A" />
      <rect x="300" y="368" width="68" height="8" rx="3" fill="#EADBD2" />
      <path d="M362 304c26 0 24 46 46 40" stroke="#FBF3EC" strokeWidth="4" fill="none" strokeLinecap="round" />

      {/* car */}
      <g className="car" stroke="#FBF3EC" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
        <path d="M404 356v-22q2-13 17-16l28-21q8-6 20-6h36q14 0 22 10l15 17q12 2 12 16v22" fill="rgba(255,255,255,.06)" />
        <path d="M444 316l20-16h18v16zM492 300h12q8 0 13 6l9 10h-34z" fill="rgba(255,255,255,.1)" strokeWidth="2.2" />
        <path d="M404 356h12M454 356h52M544 356h6" />
        <circle cx="435" cy="358" r="15" fill="#2E0A0F" />
        <circle cx="525" cy="358" r="15" fill="#2E0A0F" />
      </g>

      {/* energy: sun → panels → charger → car */}
      <g fill="none" stroke="#D6AE58" strokeWidth="3.2" strokeLinecap="round">
        <path className="energy" d="M132 112C200 138 262 152 330 156" />
        <path className="energy" d="M334 172V262" />
        <path className="energy" d="M362 304c26 0 24 46 46 40" />
      </g>
      <g className="flow-group" fill="none" stroke="#FFF1C2" strokeWidth="3.2" strokeLinecap="round" strokeDasharray="4 16">
        <path className="flow" d="M132 112C200 138 262 152 330 156" opacity="0" />
        <path className="flow" d="M334 172V262" opacity="0" />
        <path className="flow" d="M362 304c26 0 24 46 46 40" opacity="0" />
      </g>
    </svg>
  )
}

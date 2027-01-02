/** Drawings shared by the scroll stories, in the site's palette. The road is at y = 690. */

export function Palm({ x, h, flip = 1 }: { x: number; h: number; flip?: 1 | -1 }) {
  return (
    <g transform={`translate(${x} 690) scale(${flip} 1)`} fill="none" stroke="var(--st-far)" strokeLinecap="round">
      <path d={`M0 0C6 ${-h * 0.4} 4 ${-h * 0.7} 20 ${-h}`} strokeWidth="9" />
      <g strokeWidth="7" transform={`translate(20 ${-h})`}>
        <path d="M0 0C-20-26-50-26-74-4M0 0C-26-6-46 10-58 36M0 0C-4-30 16-50 44-50M0 0C24-18 54-14 74 10M0 0C18 4 34 22 36 48" />
      </g>
    </g>
  )
}

/** Hills, palms and the road, from x = -600 to `to`. */
export function Land({ palms, to = 2100 }: { palms: [x: number, h: number, flip?: 1 | -1][]; to?: number }) {
  const hills = Array.from({ length: Math.ceil((to + 600) / 900) }, (_, i) => `Q${-300 + i * 900} 540 ${i * 900} 600T${300 + i * 900} 590`).join('')
  return (
    <>
      <path d={`M-600 690V600${hills}V690Z`} fill="var(--st-far)" opacity=".45" />
      {palms.map(([x, h, flip]) => (
        <Palm key={x} x={x} h={h} flip={flip} />
      ))}
      <path d={`M-600 690H${to}V1100H-600Z`} fill="var(--st-road)" />
      <path d={`M-600 690H${to}`} stroke="var(--brand-line)" strokeWidth="3" />
      <path className="st-dash" d={`M-600 782H${to}`} stroke="var(--paper)" strokeWidth="5" strokeDasharray="46 40" />
    </>
  )
}

/** The gold coin that carries the visitor. Move .st-coin, spin .st-coin__face. */
export function Coin({ r = 30 }: { r?: number }) {
  return (
    <g className="st-coin">
      <radialGradient id="st-glow">
        <stop offset=".3" stopColor="var(--gold-bright)" />
        <stop offset="1" stopColor="var(--gold-bright)" stopOpacity="0" />
      </radialGradient>
      <circle className="st-coin__glow" r={r * 4.5} fill="url(#st-glow)" opacity="0" />
      <g className="st-coin__face">
        <circle r={r} fill="var(--gold)" />
        <circle r={r * 0.92} fill="var(--gold-bright)" />
        <circle r={r * 0.72} fill="none" stroke="var(--gold-soft)" strokeWidth="2.5" strokeDasharray="4 5" />
        <text y={r * 0.36} textAnchor="middle" className="st-coin__sign" fontSize={r}>
          ₹
        </text>
      </g>
    </g>
  )
}

const LOOKS = [
  { top: 'var(--brand)', low: 'var(--paper)' },
  { top: 'var(--gold-bright)', low: 'var(--brand-dusk)' },
  { top: 'var(--paper)', low: 'var(--brand)' },
  { top: 'var(--brand-deep)', low: 'var(--gold-soft)' },
] as const

/** A standing figure, feet at (x, 690). Every second one wears a long skirt, the others a mundu. */
export function Person({ x, look = 0, size = 1 }: { x: number; look?: number; size?: number }) {
  const c = LOOKS[look % LOOKS.length]
  return (
    <g transform={`translate(${x} 690) scale(${size})`}>
      <g className="st-person">
        <ellipse rx="20" ry="4" fill="var(--brand-ink)" opacity=".15" />
        <path d={look % 2 ? 'M-12-62H12L19-2H-19Z' : 'M-13-62H13L14-10H-14Z'} fill={c.low} stroke="var(--brand-line)" />
        {look % 2 === 0 && <path d="M-7-10V-2M7-10V-2" stroke="var(--muted)" strokeWidth="5" strokeLinecap="round" />}
        <path d="M-16-96Q-16-106-6-106H6Q16-106 16-96L13-58H-13Z" fill={c.top} stroke="var(--brand-line)" />
        <circle cy="-120" r="12" fill="var(--st-skin)" />
        <path d={look % 2 ? 'M-13-118C-14-138 14-138 13-118C14-106 15-104 12-104C10-116 6-126-4-127C-10-126-11-122-13-118Z' : 'M-12-122C-12-137 12-137 12-122C6-129-6-129-12-122Z'} fill="var(--ink)" />
      </g>
    </g>
  )
}

/** A tiled Kerala house, 260 wide, its floor centred at (x, 690). Parts are built by .st-wall, .st-roof, .st-fit. */
export function House({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 690)`}>
      <rect className="st-wall" x="-112" y="-148" width="224" height="148" fill="#fff" stroke="var(--brand-line)" strokeWidth="2" />
      <g className="st-roof">
        <path d="M-146-140 -70-236H70L146-140Z" fill="var(--brand)" />
        <path d="M-122-170H122M-98-200H98" stroke="var(--brand-deep)" strokeWidth="3" />
        <path d="M-50-140 0-214 50-140Z" fill="var(--brand-deep)" />
        <circle cy="-166" r="9" fill="var(--gold-soft)" />
      </g>
      <g className="st-fit">
        <rect x="-22" y="-88" width="44" height="88" fill="var(--brand-dusk)" />
        <circle cx="13" cy="-42" r="3" fill="var(--gold-bright)" />
        {[-88, 48].map((w) => (
          <g key={w}>
            <rect x={w} y="-98" width="40" height="42" rx="3" fill="var(--gold-soft)" stroke="var(--brand)" strokeWidth="4" />
            <path d={`M${w + 20}-98V-56`} stroke="var(--brand)" strokeWidth="3" />
          </g>
        ))}
        <rect x="-124" y="-8" width="248" height="8" fill="var(--muted)" opacity=".6" />
      </g>
    </g>
  )
}

/** A pile of n coins standing at (x, 690); each is .st-pile__coin, 14 high, bottom one first. */
export function Pile({ x, n, className = '' }: { x: number; n: number; className?: string }) {
  return (
    <g transform={`translate(${x} 690)`} className={className}>
      {Array.from({ length: n }, (_, i) => (
        <g key={i} className="st-pile__coin">
          <rect x="-28" y={-14 * (i + 1)} width="56" height="14" rx="5" fill="var(--gold-bright)" stroke="var(--gold)" strokeWidth="2" />
          <path d={`M-18 ${-14 * i - 4}V${-14 * i - 10}M-6 ${-14 * i - 4}V${-14 * i - 10}M6 ${-14 * i - 4}V${-14 * i - 10}M18 ${-14 * i - 4}V${-14 * i - 10}`} stroke="var(--gold)" strokeWidth="2" />
        </g>
      ))}
    </g>
  )
}

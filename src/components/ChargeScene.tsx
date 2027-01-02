import { Land } from './StoryArt'

/**
 * The drawings for ChargeStory: the bank's own station (slanted canopy, angled pillars, tall charger on a plinth)
 * in the site's palette. Markup only; ChargeStory moves the parts by their cs-* class names.
 * World: 1440 x 810, road at y = 690. The car is drawn from its rear wheel line: x 0…270, road at y = 0.
 */
const PANELS = [0, 1, 2, 3, 4, 5]

function Car() {
  return (
    <g className="cs-car">
      <ellipse cx="136" cy="1" rx="140" ry="7" fill="var(--brand-ink)" opacity=".16" />
      <path
        d="M10-24C6-40 8-58 20-66L48-100Q56-110 72-111H136Q152-110 164-100L200-72 244-63Q264-58 266-42V-26Q266-20 258-20H18Q11-20 10-24Z"
        fill="var(--brand)"
      />
      <path d="M12-40H264V-26Q264-20 258-20H18Q11-20 10-26Z" fill="var(--brand-dusk)" />
      <path d="M50-72 66-96Q70-101 78-101H106V-72ZM114-72V-101H134Q146-101 154-94L182-72Z" fill="var(--brand-soft)" />
      <path d="M62-72 80-101H92L74-72ZM124-72 142-100 150-97 135-72Z" fill="#fff" opacity=".65" />
      <path d="M110-68V-30M186-68Q190-50 184-32" stroke="var(--brand-dusk)" strokeWidth="1.6" fill="none" />
      <path d="M92-62H104M164-62H176" stroke="var(--gold-bright)" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M242-60 260-54 258-47 244-50Z" fill="var(--gold-soft)" />
      <path d="M11-58 21-62 22-50 9-48Z" fill="var(--gold-bright)" />
      {/* the battery under the floor fills while the car charges */}
      <rect x="98" y="-45" width="78" height="17" rx="5" fill="var(--brand-ink)" stroke="var(--on-dark)" strokeWidth="1.6" />
      <rect className="cs-cell" x="101" y="-42" width="72" height="11" rx="3" fill="var(--gold-bright)" />
      <circle className="cs-port" cx="226" cy="-52" r="6.5" fill="var(--brand-ink)" stroke="var(--gold-bright)" strokeWidth="2" />
      {[62, 212].map((x) => (
        <g key={x} transform={`translate(${x} -24)`}>
          <circle r="29" fill="var(--brand-ink)" />
          <g className="cs-wheel">
            <circle r="24" fill="var(--ink)" />
            <circle r="14" fill="var(--brand-line)" />
            <path d="M0-14V14M-12-7 12 7M-12 7 12-7" stroke="var(--muted)" strokeWidth="2.6" />
            <circle r="4" fill="var(--brand)" />
          </g>
        </g>
      ))}
    </g>
  )
}

/** A QR-like pattern (decorative, does not scan). */
function Qr({ size }: { size: number }) {
  const u = size / 7
  const on = ['1110111', '1010101', '1110011', '0101100', '1110101', '1010010', '1110111']
  return (
    <g fill="var(--brand-ink)">
      {on.flatMap((row, y) => [...row].map((c, x) => (c === '1' ? <rect key={`${x}-${y}`} x={x * u} y={y * u} width={u + 0.2} height={u + 0.2} /> : null)))}
    </g>
  )
}

function Plug() {
  return (
    <>
      <rect x="-4" y="-8" width="24" height="16" rx="5" fill="var(--ink)" />
      <rect x="-11" y="-5" width="9" height="10" rx="2" fill="var(--gold-bright)" />
    </>
  )
}

export function StationScene() {
  return (
    <svg className="st-scene" viewBox="0 0 1440 810" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <radialGradient id="csGlow">
          <stop offset="0" stopColor="var(--gold-bright)" stopOpacity=".5" />
          <stop offset="1" stopColor="var(--gold-bright)" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* outside the world group: the camera zoom leaves the sun alone */}
      <g className="cs-sun">
        <circle r="120" fill="url(#csGlow)" />
        <circle r="38" fill="var(--gold-bright)" />
      </g>
      <g className="cs-world">
        <Land palms={[[560, 250], [610, 190, -1], [1290, 280], [1390, 210, -1]]} />
        <path d="M680 696 640 752H1100L1092 696" fill="none" stroke="var(--gold-bright)" strokeWidth="4" strokeLinejoin="round" />

        {/* canopy: pillars, roof panels, name board */}
        <g fill="var(--muted)">
          <path d="M712 420H730V690H712ZM712 500 660 430H684L712 466Z" />
          <path d="M1140 390H1158V690H1140ZM1158 470 1204 398H1182L1158 436Z" />
        </g>
        <g transform="rotate(-4.6 920 390)">
          <path d="M700 340 728 284H1142L1114 340Z" fill="var(--brand-ink)" stroke="var(--paper)" strokeWidth="2" />
          <g stroke="var(--on-dark)" strokeOpacity=".45" strokeWidth="1.5">
            {PANELS.slice(1).map((i) => (
              <path key={i} d={`M${700 + i * 69} 340 ${728 + i * 69} 284`} />
            ))}
            <path d="M714 312H1128" />
          </g>
          <path className="cs-shine" d="M700 340 728 284H1142L1114 340Z" fill="var(--gold-bright)" />
          <path d="M760 340V352M1060 340V352" stroke="var(--muted)" strokeWidth="6" />
          <rect x="640" y="350" width="570" height="66" fill="#fff" stroke="var(--brand-line)" strokeWidth="2" />
          <path d="M640 350H826L846 416H640Z" fill="var(--brand)" />
          <text x="662" y="395" className="cs-board cs-board--bank">SRK SCB</text>
          <text x="868" y="393" className="cs-board">EV CHARGING STATION</text>
          <path d="M640 416H1210L1180 424H690Z" fill="var(--muted)" opacity=".5" />
        </g>

        {/* energy: roof → pillar → charger */}
        <path className="cs-wire" d="M1149 424V668H1084" />
        <path className="cs-flow" d="M1149 424V668H1084" />

        {/* charger */}
        <rect x="1006" y="672" width="92" height="18" rx="3" fill="var(--gold-bright)" />
        <rect x="1018" y="516" width="68" height="156" rx="9" fill="#fff" stroke="var(--brand-line)" strokeWidth="2" />
        <path d="M1018 525Q1018 516 1027 516H1077Q1086 516 1086 525V574H1018Z" fill="var(--brand-ink)" />
        <rect x="1028" y="526" width="48" height="38" rx="5" fill="var(--brand-dusk)" stroke="var(--gold-bright)" strokeWidth="1.5" />
        <path className="cs-bolt" d="m1054 531-9 15h8l-4 13 11-16h-8l4-12Z" fill="var(--gold-bright)" />
        <rect className="cs-qr-halo" x="1031" y="583" width="42" height="42" rx="6" fill="none" stroke="var(--gold-bright)" strokeWidth="5" />
        <g transform="translate(1036 588)">
          <rect x="-3" y="-3" width="38" height="38" rx="3" fill="#fff" stroke="var(--brand-line)" />
          <Qr size={32} />
        </g>
        <circle className="cs-led" cx="1052" cy="648" r="5" fill="var(--gold-bright)" />

        {/* the plug back in its holder, behind the car as it drives off */}
        <g className="cs-rest">
          <path d="M1024 652C1000 700 1052 676 1024 606" stroke="var(--ink)" strokeWidth="6.5" fill="none" strokeLinecap="round" />
          <g transform="translate(1006 606)">
            <Plug />
          </g>
        </g>
        <Car />

        {/* the cable is redrawn from the charger to wherever the plug is */}
        <g className="cs-lead">
          <path className="cs-cable" stroke="var(--ink)" strokeWidth="6.5" fill="none" strokeLinecap="round" />
          <path className="cs-cable cs-cable--live" fill="none" />
          <g className="cs-plug">
            <Plug />
          </g>
        </g>
        <circle className="cs-click" r="14" fill="none" stroke="var(--gold-bright)" strokeWidth="4" />
      </g>
    </svg>
  )
}

export function PhoneScene() {
  return (
    <svg className="cs-phone" viewBox="0 0 200 400" aria-hidden="true">
      <rect x="3" y="3" width="194" height="394" rx="30" fill="var(--ink)" />
      <rect x="12" y="12" width="176" height="376" rx="22" fill="var(--paper)" />
      <path d="M12 34Q12 12 34 12H166Q188 12 188 34V76H12Z" fill="var(--brand)" />
      <rect x="76" y="18" width="48" height="9" rx="4.5" fill="var(--ink)" />
      <text x="100" y="58" className="cs-t cs-t--head">Zeon Charging</text>

      {/* first time: download, register, add money */}
      <g className="cs-app">
        {['Download', 'Register', 'Add money'].map((t, i) => (
          <g key={t} transform={`translate(28 ${98 + i * 54})`}>
            <rect width="144" height="42" rx="12" fill="#fff" stroke="var(--brand-line)" strokeWidth="1.5" />
            <text x="48" y="27" className="cs-t cs-t--row">{t}</text>
            <circle cx="24" cy="21" r="11" fill="none" stroke="var(--brand-line)" strokeWidth="2.5" />
            <g className="cs-tick">
              <circle cx="24" cy="21" r="12" fill="var(--gold-bright)" />
              <path d="m18 21 4.5 4.5 8-9" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          </g>
        ))}
        {[0, 1, 2].map((i) => (
          <g key={i} className="cs-coin">
            <g transform={`translate(100 ${352 - i * 15})`}>
              <ellipse rx="34" ry="11" cy="7" fill="var(--gold)" />
              <ellipse rx="34" ry="11" fill="var(--gold-bright)" />
              <ellipse rx="24" ry="7" fill="none" stroke="var(--gold-soft)" strokeWidth="2" />
            </g>
          </g>
        ))}
      </g>

      {/* scan the code on the charger */}
      <g className="cs-scan">
        <rect x="28" y="98" width="144" height="144" rx="14" fill="#fff" stroke="var(--brand-line)" strokeWidth="1.5" />
        <g transform="translate(51 121)">
          <Qr size={98} />
        </g>
        <path d="M40 128V110H58M142 110H160V128M160 212V230H142M58 230H40V212" fill="none" stroke="var(--brand)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <rect className="cs-scanline" x="38" y="112" width="124" height="4" rx="2" fill="var(--gold-bright)" />
        <g className="cs-btn cs-btn--start">
          <rect x="28" y="290" width="144" height="48" rx="14" fill="var(--brand)" />
          <text x="100" y="320" className="cs-t cs-t--btn">Start Charging</text>
        </g>
      </g>

      {/* charging, then stop */}
      <g className="cs-prog">
        <circle cx="100" cy="176" r="58" fill="none" stroke="var(--brand-soft)" strokeWidth="13" />
        <circle className="cs-ring" cx="100" cy="176" r="58" fill="none" stroke="var(--gold-bright)" strokeWidth="13" strokeLinecap="round" transform="rotate(-90 100 176)" />
        <path d="m106 138-25 42h19l-9 34 30-44h-20l11-32Z" fill="var(--brand)" />
        <text x="100" y="268" className="cs-t cs-t--state">Charging</text>
        <g className="cs-btn cs-btn--stop">
          <rect x="28" y="290" width="144" height="48" rx="14" fill="#fff" stroke="var(--brand)" strokeWidth="2.5" />
          <text x="100" y="320" className="cs-t cs-t--btn cs-t--stop">Stop</text>
        </g>
      </g>
      <circle className="cs-tap" r="20" fill="var(--gold-bright)" />
    </svg>
  )
}

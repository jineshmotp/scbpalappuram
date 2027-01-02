import { REPORT } from '../data/site'
import { coinMoves } from '../lib/coin'
import { gsap } from '../lib/gsap'
import ScrollStory, { type StoryBuild, type StoryStep } from './ScrollStory'
import { Coin, House, Land, Person, Pile } from './StoryArt'

const num = (value: string, name: string) => (
  <>
    <strong className="story__num">{value}</strong> {name}
  </>
)

// From the 2025–26 annual report. The year before, member classes and profit are on the About page.
const STEPS: StoryStep[] = [
  { at: 0, title: num(REPORT.members.toLocaleString('en-IN'), 'members'), ml: 'അംഗങ്ങൾ', body: <p>The bank belongs to its members.</p> },
  { at: 25, title: num(`₹${REPORT.depositsCrore} cr`, 'deposits'), ml: 'നിക്ഷേപങ്ങൾ', body: <p>Savings that families keep with the bank.</p> },
  { at: 50, title: num(`₹${REPORT.loansCrore} cr`, 'loans'), ml: 'വായ്പകൾ', body: <p>The same money goes back out as loans for homes, farms and small needs.</p> },
  { at: 75, title: num(`₹${Math.round(REPORT.turnoverCrore)} cr`, 'total business'), ml: 'മൊത്തം ബിസിനസ്', body: <p>All of it together, in {REPORT.year}.</p> },
]

const FIELD = 1790

function Scene() {
  return (
    <svg className="st-scene" viewBox="0 0 1440 810" aria-hidden="true">
      <g className="st-world">
        <Land to={3000} palms={[[560, 250], [1200, 230, -1], [1290, 300], [1640, 260, -1], [2080, 280], [2200, 220, -1]]} />

        <path className="bk-loop" d="M985 430C1060 250 1425 250 1500 440" />
        <path className="bk-loop" d="M1500 742C1400 790 1085 790 985 742" />

        {/* the bank: tiled roof, red name board, pillars */}
        <g className="bk-town" transform="translate(985 690)">
          <rect x="-130" y="-190" width="260" height="190" fill="#fff" stroke="var(--brand-line)" strokeWidth="2" />
          <path d="M-168-186-120-252H120L168-186Z" fill="var(--brand-deep)" />
          <path d="M-146-210H146M-132-232H132" stroke="var(--brand-ink)" strokeWidth="3" opacity=".6" />
          <rect x="-150" y="-186" width="300" height="46" fill="var(--brand)" />
          <text y="-154" textAnchor="middle" className="cs-board cs-board--bank">
            SRK SCB
          </text>
          <rect x="-30" y="-104" width="60" height="104" fill="var(--brand-dusk)" />
          <rect className="bk-light" x="-24" y="-98" width="48" height="98" fill="var(--gold-bright)" opacity="0" />
          {[-106, 58].map((x) => (
            <g key={x}>
              <rect x={x} y="-108" width="48" height="52" rx="3" fill="var(--gold-soft)" stroke="var(--brand)" strokeWidth="4" />
              <path d={`M${x + 24}-108V-56M${x}-82H${x + 48}`} stroke="var(--brand)" strokeWidth="3" />
            </g>
          ))}
          {[-142, -44, 34, 132].map((x) => (
            <rect key={x} x={x} y="-140" width="10" height="140" fill="var(--st-far)" stroke="var(--brand-line)" />
          ))}
          <rect x="-160" y="-10" width="320" height="10" fill="var(--muted)" opacity=".6" />
        </g>

        {/* what the loans build: a house, then a field */}
        <House x={1500} />
        <g transform={`translate(${FIELD} 690)`}>
          <path d="M-120 4H130L150 26H-140Z" fill="var(--st-clay)" />
          {[-100, -62, -24, 14, 52, 90].map((x) => (
            <g key={x} transform={`translate(${x} 8)`}>
              <path className="bk-crop" d="M0 0V-78M0-22C-16-28-22-40-22-54C-8-50 0-38 0-22ZM0-36C16-42 22-54 22-68C8-64 0-52 0-36ZM0-78C-9-88-7-102 0-112C7-102 9-88 0-78Z" fill="var(--gold-bright)" stroke="var(--gold)" strokeWidth="3" />
            </g>
          ))}
        </g>

        <g className="bk-town">
          <Pile x={1196} n={6} className="bk-pile" />
          <Pile x={1262} n={9} className="bk-pile" />
        </g>
        {[0, 1, 2, 3].map((i) => (
          <circle key={i} className="bk-small" r="13" fill="var(--gold-bright)" stroke="var(--gold)" strokeWidth="3" />
        ))}
        <Coin />
        <g className="bk-town">
          {[840, 716, 778, 1150, 1216].map((x, i) => (
            <Person key={x} x={x} look={i} size={1.1 + (i % 2) * 0.08} />
          ))}
        </g>
      </g>
    </svg>
  )
}

const build: StoryBuild = (q, { wide }) => {
  const tl = gsap.timeline({ paused: true, defaults: { ease: 'none' } })
  const { roll, hop } = coinMoves(tl, q)
  const coin = q('.st-coin')
  const world = q('.st-world')[0]
  const cam = { at: 985, zoom: 1 } // the world point in the middle of the picture, and how near
  const people = q('.st-person')
  const small = q('.bk-small')
  const look = (at: number, duration: number, to: number, zoom: number) => tl.to(cam, { at: to, zoom, duration, ease: 'power1.inOut' }, at)
  const draw = () => world.setAttribute('transform', `translate(${(wide ? 985 : 996) - cam.at * cam.zoom} ${690 - 690 * cam.zoom}) scale(${cam.zoom})`)

  gsap.set(coin, { x: 380, y: 660 })
  gsap.set(small, { autoAlpha: 0, x: 778, y: 600 })

  // 1 the members arrive, and the coin with them
  tl.from(people, { x: (i: number) => (i < 3 ? -260 : 260), autoAlpha: 0, duration: 7, stagger: 1.3, ease: 'power2.out' }, 1)
    .to(people, { y: -9, duration: 0.7, stagger: { each: 0.25, repeat: 7, yoyo: true }, ease: 'sine.inOut' }, 3)
  roll(0, 9, 650, 2, 'power1.out')
  hop(10, 3.5, 778, 515, 440)
  tl.to(coin, { y: 500, duration: 1.2, repeat: 5, yoyo: true, ease: 'sine.inOut' }, 13.5)

  // 2 savings go in at the door, and the piles grow
  tl.to(people.slice(3), { x: 420, autoAlpha: 0, duration: 4, ease: 'power1.in' }, 22)
  hop(26, 4, 985, 636, 420)
  tl.to(coin, { autoAlpha: 0, scale: 0.5, duration: 0.8 }, 30).to(q('.bk-light'), { opacity: 0.7, duration: 1 }, 30)
  small.forEach((c, i) => {
    const t = 29 + i * 2.6
    tl.set(c, { autoAlpha: 1, x: [716, 778, 840, 716][i], y: 590 }, t)
      .to(c, { x: 985, duration: 3 }, t)
      .to(c, { y: 470, duration: 1.3, ease: 'power2.out' }, t)
      .to(c, { y: 640, duration: 1.7, ease: 'power2.in' }, t + 1.3)
      .set(c, { autoAlpha: 0 }, t + 3)
  })
  tl.from(q('.bk-pile .st-pile__coin'), { autoAlpha: 0, y: -50, duration: 1, stagger: 0.75, ease: 'power2.out' }, 31)

  // 3 loans go out: a house, a field
  look(49, 6, 1610, 1)
  tl.to(q('.bk-town'), { autoAlpha: 0, duration: 2 }, 50.5) // it would pass under the words
  tl.set(coin, { x: 1000, y: 640 }, 48).to(coin, { autoAlpha: 1, scale: 1, duration: 0.8 }, 48.2)
  hop(49, 5, 1500, 640, 380)
  tl.from(q('.st-wall'), { scaleY: 0, transformOrigin: '50% 100%', duration: 3.5, ease: 'power2.out' }, 53.5)
    .from(q('.st-roof'), { y: -190, autoAlpha: 0, duration: 3, ease: 'bounce.out' }, 56.5)
    .from(q('.st-fit'), { autoAlpha: 0, duration: 1.6 }, 58.5)
  hop(59.5, 4, FIELD, 650, 420)
  tl.to(coin, { autoAlpha: 0, scale: 0.4, duration: 0.8 }, 63.5)
    .from(q('.bk-crop'), { scaleY: 0, transformOrigin: '50% 100%', duration: 3.5, stagger: 0.7, ease: 'back.out(1.4)' }, 64)

  // 4 and round again: out as loans, back as savings
  look(74, 7, 1330, wide ? 0.72 : 0.53)
  tl.to(q('.bk-town'), { autoAlpha: 1, duration: 2.5 }, 77)
  tl.fromTo(q('.bk-loop'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 3 }, 77)
    .set(coin, { x: 985, y: 430 }, 76)
    .to(coin, { autoAlpha: 1, scale: 1.25, duration: 1.5 }, 77)
  hop(79, 7, 1500, 440, 270)
  tl.to(coin, { y: 742, duration: 2, ease: 'power1.in' }, 86)
  roll(88, 7, 985, -3)
  tl.to(coin, { y: 385, scale: 1.5, duration: 4, ease: 'power2.out' }, 95)
    .to(q('.st-coin__glow'), { opacity: 0.6, duration: 3 }, 96)
    .to({}, { duration: 0.01 }, 99.99)
  return { tl, draw }
}

/** Home: the bank in numbers, as one coin's round trip: members, savings, loans, and back. */
export default function BankStory() {
  return (
    <ScrollStory
      id="numbers-h"
      title={`The bank in numbers, ${REPORT.year.replace('–', '\u2060–\u2060')}`} // the year never breaks over two lines
      ml="ബാങ്ക് കണക്കുകളിൽ"
      steps={STEPS}
      scene={<Scene />}
      build={build}
      screens={4.8}
      still={45}
      skip={{ to: '#about-bank', label: 'Skip to about the bank' }}
    />
  )
}

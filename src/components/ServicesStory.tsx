import { DEPOSIT_RATES, REPORT } from '../data/site'
import { coinMoves } from '../lib/coin'
import { gsap } from '../lib/gsap'
import ScrollStory, { type StoryBuild, type StoryStep } from './ScrollStory'
import { Coin, House, Land, Person, Pile } from './StoryArt'

const best = DEPOSIT_RATES.rows[DEPOSIT_RATES.rows.length - 1].rate.toFixed(2)
const LEN = 100 / 6
const GAP = 1300 // the services stand this far apart along the road

const STEPS: StoryStep[] = [
  {
    anchor: 'savings',
    title: 'Savings account',
    ml: 'സേവിംഗ്സ് അക്കൗണ്ട്',
    body: <p>Open a savings account for your everyday money with your local cooperative bank. Savings bank interest: {DEPOSIT_RATES.savings.toFixed(2)}% a year.</p>,
  },
  {
    anchor: 'deposits',
    title: 'Deposit schemes',
    ml: 'നിക്ഷേപ പദ്ധതികൾ',
    body: (
      <p>
        Fixed deposits from 15 days, at up to {best}% a year, and {DEPOSIT_RATES.seniorExtra}% more for senior citizens. <a href="#rates">See interest rates</a>
      </p>
    ),
  },
  {
    anchor: 'loans',
    title: 'Loan facilities',
    ml: 'വായ്പകൾ',
    body: (
      <p>
        Loans for every need of our members, with gold loans given quickly at a low rate of interest. <a href="#calculator">Work out your EMI</a>
      </p>
    ),
  },
  {
    anchor: 'locker',
    title: 'Safe deposit locker',
    ml: 'സേഫ് ഡെപ്പോസിറ്റ് ലോക്കർ',
    body: <p>Lockers for gold, documents and valuables, available at all branches.</p>,
  },
  {
    anchor: 'membership',
    title: 'Membership',
    ml: 'അംഗത്വം',
    body: (
      <p>
        Become a member of the cooperative and take part in the bank that serves your community. {REPORT.members.toLocaleString('en-IN')} members on {REPORT.asOn}.
      </p>
    ),
  },
  {
    anchor: 'solar',
    title: 'Solar schemes & community services',
    ml: 'സൗരോർജ്ജ പദ്ധതികൾ',
    body: <p>Initiatives for sustainable local development, including solar energy.</p>,
  },
].map((s, i) => ({ ...s, at: i * LEN }))

/** The road with one stop for each service, centred at x = 985 + GAP * i. */
function Scene() {
  const stop = (i: number) => `translate(${985 + i * GAP} 0)`
  return (
    <svg className="st-scene" viewBox="0 0 1440 810" aria-hidden="true">
      <g className="st-world">
        <Land
          to={6.4 * GAP}
palms={Array.from({ length: 6 }, (_, i) => [[640 + i * GAP, 230 + (i % 3) * 20], [1230 + i * GAP, 280 - (i % 2) * 40, -1]] as [number, number, (1 | -1)?][]).flat()}
        />

        {/* behind the coin */}
        <g className="sv-stop-1" transform={stop(1)}>
          {[2, 4, 6, 8].map((n, i) => (
            <Pile key={n} x={-170 + i * 72} n={n} className="sv-pile" />
          ))}
          <Pile x={130} n={11} className="sv-tall" />
        </g>
        <g className="sv-stop-3" transform={stop(3)}>
          <rect x="-135" y="-262" width="270" height="262" rx="14" transform="translate(0 690)" fill="var(--brand-dusk)" />
          <rect x="-116" y="447" width="232" height="224" rx="6" fill="var(--brand-ink)" stroke="var(--gold)" strokeWidth="3" />
          <path d="M-116 560H116" stroke="var(--gold)" strokeWidth="5" />
          {/* papers and a gold chain on the shelves */}
          <path d="M-92 500H-40V557H-92ZM-84 492H-32V548" fill="var(--paper)" stroke="var(--brand-line)" strokeWidth="2" />
          <path d="M-82 516H-52M-82 528H-52M-82 540H-62" stroke="var(--muted)" strokeWidth="3" />
          <path d="M26 505C26 560 92 560 92 505" fill="none" stroke="var(--gold-bright)" strokeWidth="6" strokeDasharray="2 8" strokeLinecap="round" />
          <circle cx="59" cy="549" r="8" fill="var(--gold-bright)" />
        </g>
        <g className="sv-stop-5" transform={stop(5)}>
          <g transform="translate(-985 0)">
            <House x={930} />
          </g>
          <path d="M150 690V560M215 690V540" stroke="var(--muted)" strokeWidth="9" />
          <path d="M104 586 138 498H290L256 586Z" fill="var(--brand-ink)" stroke="var(--paper)" strokeWidth="3" />
          <path className="sv-shine" d="M104 586 138 498H290L256 586Z" fill="var(--gold-bright)" opacity="0" />
          <path d="M142 586 176 498M180 586 214 498M218 586 252 498M121 542H273" stroke="var(--on-dark)" strokeOpacity=".5" strokeWidth="2" />
          <path className="sv-current" d="M150 640H57" />
        </g>

        <Coin />

        {/* in front of the coin */}
        <g className="sv-stop-0" transform={stop(0)}>
          <g className="sv-pot">
            <ellipse cy="690" rx="86" ry="8" fill="var(--brand-ink)" opacity=".16" />
            <path d="M-52 690C-118 668-128 560-62 524Q-34 509-26 496H26Q34 509 62 524C128 560 118 668 52 690Z" fill="var(--st-clay)" />
            <path d="M-88 640C-108 596-90 548-50 530" stroke="var(--gold-soft)" strokeWidth="7" strokeLinecap="round" fill="none" opacity=".45" />
            <path d="M-103 606Q0 634 103 606M-104 622Q0 650 104 622" stroke="var(--gold-soft)" strokeWidth="3" fill="none" opacity=".8" />
            <rect x="-32" y="484" width="64" height="15" rx="7" fill="var(--st-clay)" stroke="var(--brand-deep)" strokeWidth="2" />
            <path d="M-22 491H22" stroke="var(--brand-ink)" strokeWidth="5" strokeLinecap="round" />
          </g>
        </g>
        <g className="sv-stop-2">
          <House x={985 + 2 * GAP} />
        </g>
        <g className="sv-stop-3" transform={stop(3)}>
          <g className="sv-door">
            <rect x="-116" y="447" width="232" height="224" rx="6" fill="var(--brand)" stroke="var(--gold)" strokeWidth="3" />
            <rect x="-98" y="465" width="196" height="188" rx="4" fill="none" stroke="var(--brand-deep)" strokeWidth="4" />
            <g transform="translate(0 559)">
              <g className="sv-wheel" stroke="var(--gold-bright)" strokeWidth="8" strokeLinecap="round" fill="none">
                <circle r="38" />
                <path d="M0-56V56M-56 0H56" />
                <circle r="9" fill="var(--gold-bright)" />
              </g>
            </g>
          </g>
        </g>
        <g className="sv-stop-4" transform={`translate(${4 * GAP} 0)`}>
          {[-150, 150, -78, 78, 0].map((dx, i) => (
            <Person key={dx} x={985 + dx} look={i} size={1.15 + (i === 4 ? 0.2 : i > 1 ? 0.1 : 0)} />
          ))}
        </g>
      </g>
    </svg>
  )
}

const build: StoryBuild = (q) => {
  const tl = gsap.timeline({ paused: true, defaults: { ease: 'none' } })
  const { roll, hop } = coinMoves(tl, q)
  const coin = q('.st-coin')
  const at = (i: number) => i * LEN
  const mid = (i: number) => 985 + i * GAP
  const houses = q('.st-wall').length // the loan house comes second in the drawing; the solar one is already built

  gsap.set(coin, { x: -60, y: 660 })
  // 1 the kudukka (clay money pot)
  roll(0, 4.5, 830, 3, 'power1.out')
  hop(4.8, 2.4, mid(0), 462, 380)
  tl.to(coin, { y: 590, duration: 1.1, ease: 'power1.in' }, 7.2)
    .to(q('.sv-pot'), { rotation: 4, svgOrigin: `0 690`, duration: 0.5, repeat: 5, yoyo: true, ease: 'sine.inOut' }, 8.2)
    .to(q('.sv-pot'), { rotation: 0, svgOrigin: `0 690`, duration: 0.4 }, 11.3)
    .to(coin, { y: 440, duration: 1, ease: 'power2.out' }, 12.6)
  hop(13.6, 1.8, 1160, 660, 420)

  // the walk to the next stop: the road slides, the coin rolls on
  for (let i = 1; i < 6; i++) {
    tl.to(q('.st-world'), { x: -i * GAP, duration: 4.4, ease: 'power1.inOut' }, at(i) - 1.2)
      // gone before it would pass under the words
      .to(q(`.sv-stop-${i - 1}`), { autoAlpha: 0, duration: 1.5 }, at(i) - 1.2)
    roll(at(i) - 1.2, 4.4, mid(i) - 165 - (i === 1 ? 60 : 0), 4)
  }

  // 2 deposits: the coin lifts as its pile grows under it
  const tall = q('.sv-tall .st-pile__coin')
  hop(at(1) + 3.6, 2.4, mid(1) + 130, 690 - 28 - 30, 400)
  tl.from(q('.sv-pile .st-pile__coin'), { autoAlpha: 0, y: -40, duration: 0.9, stagger: 0.24, ease: 'power2.out' }, at(1) + 2)
    .from(tall.slice(0, 2), { autoAlpha: 0, duration: 0.5 }, at(1) + 2)
    .from(tall.slice(2), { autoAlpha: 0, duration: 0.3, stagger: 0.55 }, at(1) + 6.4)
    .to(coin, { y: 690 - 14 * 11 - 30, duration: 5, ease: 'none' }, at(1) + 6.2)
  hop(at(1) + 13, 2.2, mid(1) + 215, 660, 420)

  // 3 a loan builds the house
  const second = (sel: string) => q(sel)[houses - 1]
  hop(at(2) + 3.6, 2, mid(2), 645, 540)
  tl.from(second('.st-wall'), { scaleY: 0, transformOrigin: '50% 100%', duration: 2.4, ease: 'power2.out' }, at(2) + 5.2)
    .from(second('.st-roof'), { y: -190, autoAlpha: 0, duration: 2.2, ease: 'bounce.out' }, at(2) + 7.4)
    .from(second('.st-fit'), { autoAlpha: 0, duration: 1.2 }, at(2) + 9.2)
    .set(coin, { autoAlpha: 0 }, at(2) + 7.6)
    .set(coin, { autoAlpha: 1, x: mid(2) + 175 }, at(2) + 11.8)
    .from(coin, { scale: 0, duration: 0.1, immediateRender: false }, at(2) + 11.8)

  // 4 the locker shuts on it, and opens again
  const door = q('.sv-door')
  const hinge = { svgOrigin: '-116 559' }
  tl.set(door, { scaleX: 0.12, ...hinge }, 0)
  hop(at(3) + 3.6, 2.2, mid(3), 530, 400)
  tl.to(door, { scaleX: 1, ...hinge, duration: 2, ease: 'power2.inOut' }, at(3) + 6.2)
    .to(q('.sv-wheel'), { rotation: 300, transformOrigin: '50% 50%', duration: 2.4, ease: 'power1.inOut' }, at(3) + 8.2)
    .to(q('.sv-wheel'), { rotation: 0, duration: 1, ease: 'power1.in' }, at(3) + 11.4)
    .to(door, { scaleX: 0.12, ...hinge, duration: 1.2, ease: 'power2.inOut' }, at(3) + 12.3)
  hop(at(3) + 13.4, 1.8, mid(3) + 190, 660, 440)

  // 5 the members lift it together
  const people = q('.st-person')
  tl.from(people, { y: 60, autoAlpha: 0, duration: 1.4, stagger: 0.5, ease: 'back.out(1.6)' }, at(4) + 2)
  hop(at(4) + 4.6, 2.4, mid(4), 476, 360)
  tl.to(people, { y: -12, duration: 0.7, stagger: { each: 0.15, repeat: 3, yoyo: true }, ease: 'sine.inOut' }, at(4) + 7)
    .to(coin, { y: 452, duration: 0.7, repeat: 3, yoyo: true, ease: 'sine.inOut' }, at(4) + 7.4)
  hop(at(4) + 12.6, 2.4, mid(4) + 215, 660, 400)

  // 6 it rises as the sun over the solar panels
  tl.to(coin, { x: mid(5) + 130, y: 300, scale: 1.5, duration: 5, ease: 'power2.out' }, at(5) + 3.8)
    .to(q('.st-coin__glow'), { opacity: 0.6, duration: 3 }, at(5) + 6)
    .to(q('.st-coin__face'), { rotation: '+=360', duration: 12 }, at(5) + 3.8)
    .to(q('.sv-shine'), { opacity: 0.6, duration: 3 }, at(5) + 7)
    .fromTo(q('.sv-current'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.5 }, at(5) + 9)
    .to({}, { duration: 0.01 }, 99.99)
  return { tl }
}

/** Banking services: one gold coin rolls from service to service. Lists of deposit, loan and member types follow on the page. */
export default function ServicesStory() {
  return (
    <ScrollStory
      id="services-h"
      title="One coin, every service"
      ml="ഒരു നാണയത്തിന്റെ യാത്ര"
      steps={STEPS}
      scene={<Scene />}
      build={build}
      screens={6.8}
      still={28}
      skip={{ to: '#service-lists', label: 'Skip to all deposit and loan types' }}
    />
  )
}

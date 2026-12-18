import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Link } from "react-router";
import StatNumber from "../components/StatNumber";
import SpotlightCard from "../components/reactbits/SpotlightCard";
import Magnet from "../components/reactbits/Magnet";
import ShinyText from "../components/reactbits/ShinyText";
import GlareHover from "../components/reactbits/GlareHover";
import AnimatedContent from "../components/reactbits/AnimatedContent";
import Icon from "../components/Icon";
import ContactBand from "../components/ContactBand";
import { Ml } from "../components/bits";
import NewsCard from "../components/NewsCard";
import { BANK, BRANCHES, DEPOSIT_RATES, EV, NEWS, REPORT, SERVICES, telHref } from "../data/site";
import Calculators from "../components/Calculators";
import Counter from "../components/reactbits/Counter";
import OpenBadge from "../components/OpenBadge";
import { gsap, MOTION_OK, useGSAP } from "../lib/gsap";
import { useScrollReveal } from "../lib/useScrollReveal";
import { addTilt, FINE_POINTER } from "../lib/tilt";

// Hero photos. The EV slides reuse the inauguration gallery photos (INAUGURATION_PHOTOS in site.ts).
const SLIDES = [
  {
    key: "bank",
    mod: "bank",
    src: "images/bank-palappuram.webp",
    w: 1601,
    h: 983,
    label: "Photo of the bank’s building at Palappuram",
    alt: "The Sreeramakrishna Service Cooperative Bank building at Palappuram, with the bank's name in Malayalam on a red sign",
  },
  {
    key: "ribbon",
    mod: "",
    pos: "62% 45%",
    src: "images/inauguration/ribbon.webp",
    w: 1200,
    h: 800,
    label: "Photo of the EV charging station inauguration",
    alt: "Shri K. Premkumar MLA cuts the ribbon to open the bank's EV charging station, with bank directors and members around him",
  },
  {
    key: "station",
    mod: "",
    src: "images/ev-station-canopy.webp",
    w: 1500,
    h: 1000,
    label: "Photo of the bank’s EV charging station at Lakkidi Koottupatha",
    alt: "The SRK SCB EV charging station: a green and white canopy reading EV Charging Station, Zeon, over a fast charger and parking bay",
  },
  {
    key: "first-charge",
    mod: "",
    pos: "55% 40%",
    src: "images/inauguration/first-charge.webp",
    w: 1200,
    h: 800,
    label: "Photo of the first charge at the EV station",
    alt: "The MLA plugs the charger into an electric car for the station's first charge, watched by bank directors",
  },
  {
    key: "neethi",
    mod: "neethi",
    src: "images/neethi-medicals.webp",
    w: 1200,
    h: 900,
    label: "Photo of the bank’s Neethi Medicals at Lakkidi Koottupatha",
    alt: "SRK SCB Neethi Medicals, the bank's medical store at Lakkidi Koottupatha, with its blue sign beside the bank's red sign",
  },
] as const;
const SLIDE_MS = 6500;

function Hero() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [motionOk] = useState(
    () => typeof window !== "undefined" && window.matchMedia(MOTION_OK).matches,
  );

  // Autoplay: only with motion allowed, paused while hovered or focused
  useEffect(() => {
    if (!motionOk || paused) return;
    const id = window.setInterval(
      () => setActive((i) => (i + 1) % SLIDES.length),
      SLIDE_MS,
    );
    return () => window.clearInterval(id);
  }, [motionOk, paused, active]);

  // One orchestrated page-load sequence, then a slow scroll parallax on the photo
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        // Main content (headline, buttons) is readable by ~0.8 s; details finish by ~1.5 s.
        // Only transforms on the headline: its words are never transparent, just masked for 0.6 s.
        gsap
          .timeline({ defaults: { ease: "power3.out" } })
          .from(".hero__line > span", { yPercent: 100, duration: 0.6, stagger: 0.07 }, 0)
          .from(".hero__est", { autoAlpha: 0, duration: 0.4 }, 0.05)
          .from(".hero__cta > *", { autoAlpha: 0, y: 10, duration: 0.45, stagger: 0.06 }, 0.25)
          .from(".hero__sub, .hero__en", { autoAlpha: 0, y: 8, duration: 0.45, stagger: 0.06 }, 0.3)
          .from(".hero__media", { clipPath: "inset(0 0 0 30%)", duration: 0.9, ease: "power3.inOut" }, 0)
          .from(".hero__panel > *", { autoAlpha: 0, x: 16, duration: 0.45, stagger: 0.07 }, 0.45);
        // 24 hr: the arrow draws three-quarters of a circle (the arrowhead rides the tip), holds, fades, and starts again
        gsap
          .timeline({ repeat: -1, repeatDelay: 0.3, delay: 0.6 })
          .set(".hero__ring-arc", { autoAlpha: 1 })
          .fromTo(".hero__ring-arc circle", { drawSVG: "0% 0%" }, { drawSVG: "0% 75%", duration: 1.9, ease: "power1.inOut" }, 0)
          .fromTo(
            ".hero__ring-head-g",
            { rotation: 60, svgOrigin: "84 84" },
            { rotation: 330, svgOrigin: "84 84", duration: 1.9, ease: "power1.inOut" },
            0,
          )
          .to(".hero__ring-arc", { autoAlpha: 0, duration: 0.4 }, 2.7);
        gsap.to(".hero__slide img", {
          yPercent: 8,
          scale: 1.06,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      });
      // Copy drifts up on scroll on wide screens only (on phones it would fade the buttons)
      mm.add(`${MOTION_OK} and (min-width: 960px)`, () => {
        gsap.to(".hero__copy", {
          y: -50,
          autoAlpha: 0.2,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "center 40%",
            end: "bottom top",
            scrub: true,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="hero" aria-label="Welcome">
      <div
        className="hero__media"
        role="region"
        aria-roledescription="carousel"
        aria-label="EV charging station"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        {SLIDES.map((sl, i) => (
          <div
            key={sl.key}
            className={`hero__slide${sl.mod ? ` hero__slide--${sl.mod}` : ""}${active === i ? " is-active" : ""}`}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${SLIDES.length}: ${sl.label}`}
            aria-hidden={active !== i}
            style={"pos" in sl ? ({ "--pos": sl.pos } as CSSProperties) : undefined}
          >
            <img
              src={`${import.meta.env.BASE_URL}${sl.src}`}
              width={sl.w}
              height={sl.h}
              {...(i === 0 ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
              decoding="async"
              alt={sl.alt}
            />
          </div>
        ))}
        <div className="hero__dots">
          {SLIDES.map((sl, i) => (
            <button
              key={sl.key}
              type="button"
              className="hero__dot"
              aria-label={`Show slide ${i + 1}: ${sl.label}`}
              aria-current={active === i}
              onClick={() => setActive(i)}
            />
          ))}
        </div>
      </div>

      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="hero__est">
            <span>Estd. {BANK.established}</span>{" "}
            <span aria-hidden="true" className="hero__est-rule" />{" "}
            <span>{BANK.grade}</span>
          </p>
          <h1 className="hero__title" lang="ml">
            <span className="hero__line">
              <span>വിശ്വാസത്തിന്റെയും</span>
            </span>{" "}
            <span className="hero__line">
              <span>സേവനത്തിന്റെയും</span>
            </span>{" "}
            <span className="hero__line">
              <span>{BANK.years} വർഷങ്ങൾ</span>
            </span>
          </h1>
          <Ml as="p" className="hero__sub">
            പാലപ്പുറം കേന്ദ്രീകരിച്ച് പ്രവർത്തിക്കുന്ന ശ്രീരാമകൃഷ്ണ സർവ്വീസ് സഹകരണ ബാങ്ക്,
            സമൂഹത്തിന്റെ സാമ്പത്തിക പുരോഗതിക്ക് നിരന്തരം സേവനം നൽകുന്നു.
          </Ml>
          <p className="hero__en">
            Trust and service since {BANK.established}. {BANK.nameEn},{" "}
            {BANK.place}, {BANK.district}: a {BANK.grade} in {BANK.taluk} taluk.
          </p>
          <div className="hero__cta">
            <Magnet padding={60} magnetStrength={4} maxOffset={10}>
              <Link to="/services" className="btn btn--solid btn--lg">
                <Ml>ഞങ്ങളുടെ സേവനങ്ങൾ</Ml>
              </Link>
            </Magnet>
            <Magnet padding={60} magnetStrength={4} maxOffset={10}>
              <Link to="/about" className="btn btn--outline btn--lg">
                <Ml>ബാങ്കിനെക്കുറിച്ച്</Ml>
              </Link>
            </Magnet>
          </div>
        </div>
      </div>

      <aside className="hero__panel" aria-label="EV charging station">
        <div className="hero__panel-head">
          <svg className="hero__leaf" viewBox="0 0 48 48" aria-hidden="true">
            <path d="M24 44c-1-9-6-15-15-19 2 10 7 16 15 19Z" fill="currentColor" opacity=".75" />
            <path d="M24 44c1-9 6-15 15-19-2 10-7 16-15 19Z" fill="currentColor" opacity=".75" />
            <path d="M24 42C17 32 17 18 24 5c7 13 7 27 0 37Z" fill="currentColor" />
          </svg>
          <p className="hero__panel-title">
            <ShinyText
              color="#fbf3ec"
              shineColor="#e9c97a"
              speed={3.2}
              delay={2}
            >
              Solar based EV charging station
            </ShinyText>
          </p>
        </div>
        <div className="hero__pill">
          <span className="hero__pill-icon">
            <Icon name="bolt" size={24} />
          </span>
          <span>
            <strong>{BANK.evPowerKw} kW</strong>
            <small>Super fast charging</small>
          </span>
        </div>
        <div className="hero__panel-row">
          <div className="hero__ring">
            {/* a circular arrow, as in the mockup: a three-quarter arc with an arrowhead at its end */}
            <svg
              className="hero__ring-arc"
              viewBox="-8 -8 184 184"
              aria-hidden="true"
            >
              <circle
                cx="84"
                cy="84"
                r="80"
                fill="none"
                stroke="currentColor"
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray="377 125.6"
                transform="rotate(-40 84 84)"
              />
              {/* arrowhead drawn at the 260° point, turned to the arc's end (230°) */}
              <g className="hero__ring-head-g" transform="rotate(330 84 84)">
                <path className="hero__ring-head" d="M68.5 -3.7 L83.9 2.8 L71.7 14.1 Z" fill="currentColor" />
              </g>
            </svg>
            <Icon name="clock" size={30} />
            <span>
              <strong>24 hr</strong>
              <small>
                Open 24x7
                <Ml className="hero__ring-ml">എല്ലാ ദിവസവും</Ml>
              </small>
            </span>
          </div>
          {/* line art: charger and car, like the station itself */}
          <svg className="hero__charger" viewBox="0 0 150 110" aria-hidden="true">
            <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <rect x="8" y="10" width="34" height="88" rx="5" />
              <rect x="15" y="20" width="20" height="18" rx="2" />
              <path className="hero__charger-bolt" d="M27 50l-5 9h7l-5 9" />
              <path d="M2 98h48" />
              <path d="M42 34h10a6 6 0 0 1 6 6v30" />
              <path className="hero__charger-flow" d="M42 34h10a6 6 0 0 1 6 6v30" />
              <g className="hero__car">
                <path d="M62 86V70c0-4 3-7 6-8l14-14c2-2 5-3 8-3h24c3 0 6 1 8 3l12 13c4 1 7 4 7 8v17" />
                <path d="M72 86h62" />
                <circle cx="78" cy="88" r="9" />
                <circle cx="128" cy="88" r="9" />
                <path d="M84 50l-8 11h56l-9-11" />
              </g>
            </g>
          </svg>
        </div>
      </aside>
    </section>
  );
}

// the six quick links from the preview: locker takes the solar slot (solar is part of the EV card)
const QUICK_SERVICES = [
  ...SERVICES.filter((s) => s.key !== "ev" && s.key !== "solar").map((s) => ({ ...s, icon: s.key as string })),
  { key: "locker", icon: "locker", ml: "സേഫ് ഡെപ്പോസിറ്റ് ലോക്കർ", en: "Safe Deposit Locker", to: "/services#locker" },
  ...SERVICES.filter((s) => s.key === "ev").map((s) => ({ ...s, icon: "ev", en: "EV Charging Station" })),
];

function QuickServices() {
  return (
    <section className="quick" aria-label="Services">
      <div className="container">
        <ul className="quick__list">
          {QUICK_SERVICES.map((s) => (
            <li key={s.key}>
              <Link to={s.to} className="quick__item">
                <span className="quick__icon">
                  <Icon name={s.icon} size={30} />
                </span>
                <span className="quick__text">
                  <Ml className="quick__ml">{s.ml}</Ml>
                  <span className="quick__en">{s.en}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// The bank in numbers, from the 2025–26 annual report. (Founding year, grade and EV power are already in the hero.)
const FACTS = [
  { icon: "membership", num: <StatNumber value={REPORT.members} duration={1.6} />, ml: "അംഗങ്ങൾ", en: "Members" },
  { icon: "deposits", num: <>₹{REPORT.depositsCrore} cr</>, ml: "നിക്ഷേപങ്ങൾ", en: "Deposits" },
  { icon: "loans", num: <>₹{REPORT.loansCrore} cr</>, ml: "വായ്പകൾ", en: "Loans" },
  { icon: "award", num: <>₹{Math.round(REPORT.turnoverCrore)} cr</>, ml: "മൊത്തം ബിസിനസ്", en: `Total business ${REPORT.year}` },
];

function Facts() {
  return (
    <section className="facts" aria-label={`The bank in numbers, ${REPORT.year}`}>
      <div className="container facts__row">
        {FACTS.map((f) => (
          <div key={f.en} className="fact">
            <span className="fact__icon" aria-hidden="true">
              <Icon name={f.icon} size={34} />
            </span>
            <span className="fact__body">
              <span className="fact__num">{f.num}</span>
              <span className="fact__label">
                <Ml>{f.ml}</Ml> {f.en}
              </span>
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

const KEY_SERVICES = [
  {
    icon: "deposits",
    title: "Deposit Schemes",
    ml: "നിക്ഷേപ പദ്ധതികൾ",
    stat: `Up to ${DEPOSIT_RATES.rows[DEPOSIT_RATES.rows.length - 1].rate.toFixed(2)}%`,
    text: "Fixed deposits from 15 days; 0.5% more for senior citizens.",
    to: "/services#rates",
  },
  {
    icon: "gold",
    title: "Gold & other loans",
    ml: "സ്വർണ്ണപ്പണയ വായ്പ",
    stat: "Low interest",
    text: "Gold loans and loans for individuals, business and community needs.",
    to: "/services#loans",
  },
  {
    icon: "ev",
    title: "EV Charging Station",
    ml: "ഇ.വി. ചാർജിംഗ്",
    stat: "60 kW · 24x7",
    text: "Solar based super fast charging at Lakkidi Koottupatha.",
    to: "/ev-charging",
  },
  {
    icon: "locker",
    title: "Safe Deposit Locker",
    ml: "സേഫ് ഡെപ്പോസിറ്റ് ലോക്കർ",
    stat: "All branches",
    text: "Keep gold, documents and valuables safe at your branch.",
    to: "/services#locker",
  },
] as const;

/* A rough map of the five branches, in the order of BRANCHES: Meetna in the south-west, the head office at
 * Palappuram, Lakkidi to the east, then Lakkidi Gate and 19th Mile. Palappuram, Lakkidi and Meetna follow
 * their places on OpenStreetMap; Lakkidi Gate and 19th Mile are placed roughly. Not to scale. */
const MAP_W = 300;
const MAP_H = 124;
const MAP_STOPS: Record<string, { x: number; y: number; side: "t" | "b" }> = {
  Palappuram: { x: 100, y: 60, side: "t" },
  Lakkidi: { x: 172, y: 34, side: "t" },
  Meetna: { x: 30, y: 94, side: "b" },
  "Lakkidi Gate": { x: 206, y: 94, side: "b" },
  "19th Mile": { x: 272, y: 58, side: "t" },
};
const ROAD = "M30 94 C 55 82, 74 66, 100 60 S 146 36, 172 34 S 200 62, 206 94 S 246 66, 272 58";
const shortName = (name: string) => name.replace(/ \(.*\)| Evening Branch/g, "");

function BranchMap() {
  const root = useRef<HTMLSpanElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const road = root.current?.querySelector<SVGPathElement>(".bmap__road");
        const car = root.current?.querySelector<SVGCircleElement>(".bmap__car");
        // once: the road draws itself and the branches drop on to it, head office first
        gsap
          .timeline({ scrollTrigger: { trigger: root.current, start: "top 85%", once: true } })
          .fromTo(".bmap__road", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.6, ease: "power2.inOut" })
          .from(".bmap__pin", { scale: 0, transformOrigin: "50% 50%", duration: 0.5, ease: "back.out(3)", stagger: 0.14 }, 0.3)
          .from(".bmap__label", { autoAlpha: 0, y: 4, duration: 0.4, stagger: 0.14 }, 0.45);
        // then a small light keeps driving between the branches
        if (road && car) {
          const len = road.getTotalLength();
          const at = { t: 0 };
          gsap.to(at, {
            t: 1,
            duration: 9,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
            delay: 2,
            onUpdate: () => {
              const pt = road.getPointAtLength(at.t * len);
              car.setAttribute("cx", pt.x.toFixed(1));
              car.setAttribute("cy", pt.y.toFixed(1));
            },
          });
        }
      });
      return () => mm.revert();
    },
    { scope: root },
  );
  return (
    <span ref={root} className="bmap" aria-hidden="true">
      <svg viewBox={`0 0 ${MAP_W} ${MAP_H}`} focusable="false">
        <path className="bmap__casing" d={ROAD} />
        <path className="bmap__road" d={ROAD} pathLength={1} />
        <circle className="bmap__car" cx={30} cy={94} r={3.2} />
        {BRANCHES.map((b, i) => {
          const s = MAP_STOPS[shortName(b.name)];
          if (!s) return null;
          return (
            <g key={b.name} className={`bmap__pin${i === 0 ? " bmap__pin--ho" : ""}`}>
              {i === 0 && <circle className="bmap__ring" cx={s.x} cy={s.y} r={9} />}
              <circle cx={s.x} cy={s.y} r={i === 0 ? 6.5 : 5} />
            </g>
          );
        })}
      </svg>
      {BRANCHES.map((b, i) => {
        const name = shortName(b.name);
        const s = MAP_STOPS[name];
        if (!s) return null;
        return (
          <span
            key={b.name}
            className={`bmap__label bmap__label--${s.side}${i === 0 ? " bmap__label--ho" : ""}`}
            style={{ left: `${(s.x / MAP_W) * 100}%`, top: `${(s.y / MAP_H) * 100}%` }}
          >
            {name}
            {i === 0 && <small>Head office</small>}
          </span>
        );
      })}
    </span>
  );
}

function AboutAndServices() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        // after the cards arrive (React Bits AnimatedContent): icons pop, gold bars draw
        gsap
          .timeline({ scrollTrigger: { trigger: ".key-grid", start: "top 82%", once: true } })
          .from(".key-card__badge", { autoAlpha: 0, duration: 0.3, stagger: 0.12 }, 0.3)
          // the pop is on the icon inside the badge: the badge's own transform belongs to the CSS hover
          .from(".key-card__badge svg", { scale: 0, rotate: -40, duration: 0.7, ease: "back.out(2.4)", stagger: 0.12 }, 0.35)
          .from(".key-card__stat", { autoAlpha: 0, x: 12, duration: 0.5, stagger: 0.12 }, 0.5)
          .from(".key-card__bar", { scaleX: 0, duration: 0.8, ease: "power3.inOut", stagger: 0.12 }, 0.45);
      });
      // Mouse over: the card tilts toward the pointer (mouse / trackpad only)
      mm.add(`${MOTION_OK} and ${FINE_POINTER}`, () => {
        return addTilt(gsap.utils.toArray<HTMLElement>(".key-card"));
      });
      return () => mm.revert();
    },
    { scope: root },
  );
  return (
    <section ref={root} className="section">
      <div className="container overview">
        <div className="overview__about">
          <h2 className="h2">
            About the bank <Ml className="h2__ml">ബാങ്കിനെക്കുറിച്ച്</Ml>
          </h2>
          <p className="prose">
            {BANK.nameEn}, {BANK.place}, established in {BANK.established}, has
            been a trusted financial partner of the community for over eight
            decades, offering a wide range of banking and cooperative services
            with a social commitment.
          </p>
          <Link to="/about" className="btn btn--outline">
            Read our story
          </Link>
        </div>

        <GlareHover
          className="branches-glare"
          width="100%"
          height="100%"
          borderRadius="var(--r-lg)"
          glareColor="#e9c97a"
          glareOpacity={0.4}
          glareSize={220}
        >
          <Link to="/branches" className="branches-card">
            <BranchMap />
            <span className="branches-card__num">{BANK.branches}</span>
            <span className="branches-card__title">
              Branches <Ml>ശാഖകൾ</Ml>
            </span>
            <span className="branches-card__text">
              Serving the community across the region
            </span>
            <span className="btn btn--ghost-light">View branches</span>
          </Link>
        </GlareHover>

        <div className="overview__services">
          <h2 className="h2">
            Key services <Ml className="h2__ml">പ്രധാന സേവനങ്ങൾ</Ml>
          </h2>
          <AnimatedContent
            className="key-grid"
            stagger={0.12}
            distance={56}
            duration={1}
            ease="power3.out"
            tilt={-14}
            blur={6}
            scale={0.94}
            threshold={0.15}
          >
            {KEY_SERVICES.map((s) => (
              <Link key={s.title} to={s.to} className="key-link">
                <SpotlightCard
                  className="key-card"
                  theme="light"
                  spotlightColor="rgba(125, 22, 33, 0.22)"
                  spotlightSize={280}
                >
                  <span className="key-card__bar" aria-hidden="true" />
                  <span className="key-card__top">
                    <span className="key-card__badge">
                      <Icon name={s.icon} size={28} />
                    </span>
                    <span className="key-card__stat">{s.stat}</span>
                  </span>
                  <span className="key-card__title">{s.title}</span>
                  <Ml className="key-card__ml">{s.ml}</Ml>
                  <span className="key-card__text">{s.text}</span>
                  <span className="key-card__more">View details</span>
                </SpotlightCard>
              </Link>
            ))}
          </AnimatedContent>
        </div>
      </div>
    </section>
  );
}

function EnergyPath() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        {
          desktop: `(min-width: 820px) and ${MOTION_OK}`,
          mobile: `(max-width: 819px) and ${MOTION_OK}`,
        },
        (ctx) => {
          const { desktop } = ctx.conditions as { desktop: boolean };
          gsap.fromTo(
            ".energy__line-fill",
            desktop ? { scaleX: 0 } : { scaleY: 0 },
            {
              ...(desktop ? { scaleX: 1 } : { scaleY: 1 }),
              ease: "none",
              scrollTrigger: {
                trigger: ".energy__steps",
                start: "top 75%",
                end: "bottom 55%",
                scrub: 0.6,
              },
            },
          );
          gsap.utils.toArray<HTMLElement>(".energy__step").forEach((step) => {
            gsap.from(step.querySelector(".energy__dot"), {
              scale: 0.5,
              backgroundColor: "#fbf3ec",
              ease: "none",
              scrollTrigger: {
                trigger: step,
                start: "top 75%",
                end: "top 55%",
                scrub: 0.6,
              },
            });
          });
        },
      );
      return () => mm.revert();
    },
    { scope: root },
  );

  const steps = [
    {
      icon: "sun",
      ml: "സൂര്യപ്രകാശം",
      en: "Sunlight",
      text: "Solar panels collect the sun’s energy.",
    },
    {
      icon: "solar",
      ml: "സൗരോർജ്ജം",
      en: "Solar power",
      text: "Solar energy powers the charging station.",
    },
    {
      icon: "bolt",
      ml: "60 kW ചാർജർ",
      en: "60 kW fast charger",
      text: "Super fast charging, open 24 hours every day.",
    },
    {
      icon: "car",
      ml: "നിങ്ങളുടെ വാഹനം",
      en: "Your vehicle",
      text: "Open 24x7 to all kinds of electric vehicles, at Lakkidi Koottupatha.",
    },
  ] as const;

  return (
    <section ref={root} className="section energy">
      <div className="container">
        <div className="energy__head">
          <Ml as="h2" className="energy__title">
            സൂര്യനിൽ നിന്ന് നിങ്ങളുടെ വാഹനത്തിലേക്ക്
          </Ml>
          <p className="energy__en">
            From the sun to your vehicle: the bank’s solar based EV charging
            station.
          </p>
          <p className="energy__first">
            <Ml>{EV.firstMl}</Ml>
            <span>{EV.first}.</span>
          </p>
        </div>
        <figure className="energy__photo">
          <img
            src={`${import.meta.env.BASE_URL}images/ev-station-canopy.webp`}
            width={1500}
            height={1000}
            loading="lazy"
            decoding="async"
            alt="The SRK SCB EV charging station: a green and white canopy reading EV Charging Station, Zeon, over a fast charger and parking bay"
          />
          <figcaption>{EV.address}, behind the Lakkidi branch</figcaption>
        </figure>
        <ol className="energy__steps">
          <span className="energy__line" aria-hidden="true">
            <span className="energy__line-fill" />
          </span>
          {steps.map((s) => (
            <li key={s.en} className="energy__step">
              <span className="energy__dot">
                <Icon name={s.icon} size={26} />
              </span>
              <Ml as="strong" className="energy__ml">
                {s.ml}
              </Ml>
              <span className="energy__step-en">{s.en}</span>
              <span className="energy__text">{s.text}</span>
            </li>
          ))}
        </ol>
        <Link to="/ev-charging" className="btn btn--solid">
          EV charging details
        </Link>
      </div>
    </section>
  );
}

function NewsTeaser() {
  return (
    <section className="section section--mist">
      <div className="container">
        <div className="row-head">
          <h2 className="h2">
            News &amp; events <Ml className="h2__ml">വാർത്തകളും പരിപാടികളും</Ml>
          </h2>
          <Link to="/news" className="link-more">
            All news
          </Link>
        </div>
        <div className="news-row">
          {NEWS.slice(0, 3).map((n, i) => (
            <NewsCard key={i} item={n} />
          ))}
        </div>
      </div>
    </section>
  );
}

function RatesAndCalc() {
  const top = DEPOSIT_RATES.rows[DEPOSIT_RATES.rows.length - 1].rate;
  return (
    <section className="section section--cream rates-home" aria-labelledby="rates-h">
      <div className="container rates-home__grid">
        <div className="rates-home__copy">
          <h2 className="h2" id="rates-h">
            Grow your savings <Ml className="h2__ml">നിക്ഷേപങ്ങൾക്ക് ആകർഷകമായ പലിശ</Ml>
          </h2>
          <p className="rates-home__big">
            <span className="rates-home__num" aria-label={`Up to ${top.toFixed(2)}% a year`}>
              <Counter value={top} decimals={2} suffix="%" duration={1.1} stagger={0.08} fontSize="inherit" fontWeight="inherit" textColor="currentColor" gap={0} padding={0} tabular />
            </span>
            <span className="rates-home__per">Fixed deposits, up to</span>
          </p>
          <p className="prose">
            Fixed deposits at up to <strong>{top.toFixed(2)}%</strong> a year, and{" "}
            <strong>{(top + DEPOSIT_RATES.seniorExtra).toFixed(2)}%</strong> for senior citizens.
          </p>
          <ul className="rates-home__list">
            {DEPOSIT_RATES.rows.slice(-3).map((r) => (
              <li key={r.en}>
                <span>{r.en}</span>
                <strong>{r.rate.toFixed(2)}%</strong>
              </li>
            ))}
          </ul>
          <Link to="/services#rates" className="btn btn--outline">
            All interest rates
          </Link>
        </div>
        <Calculators />
      </div>
    </section>
  );
}

function BranchStrip() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        // the route draws across, the cards flip up onto it, then each pin drops into place
        gsap
          .timeline({ scrollTrigger: { trigger: ".branch-strip__track", start: "top 80%", once: true } })
          .from(".branch-strip__route", { scaleX: 0, duration: 1.1, ease: "power2.inOut" }, 0)
          .from(
            ".branch-strip__item",
            { autoAlpha: 0, y: 60, rotationX: -40, transformOrigin: "50% 0%", transformPerspective: 900, duration: 0.85, ease: "power3.out", stagger: 0.11 },
            0.1,
          )
          .from(".branch-strip__pin", { y: -46, autoAlpha: 0, duration: 0.75, ease: "bounce.out", stagger: 0.11 }, 0.45)
          .from(".branch-strip__no", { autoAlpha: 0, x: 10, duration: 0.4, stagger: 0.11 }, 0.7);
      });
      mm.add(`${MOTION_OK} and ${FINE_POINTER}`, () => addTilt(gsap.utils.toArray<HTMLElement>(".branch-strip__item"), 12));
      return () => mm.revert();
    },
    { scope: root },
  );
  return (
    <section ref={root} className="section branch-strip" aria-labelledby="branch-strip-h">
      <div className="container">
        <div className="row-head">
          <h2 className="h2" id="branch-strip-h">
            Visit a branch <Ml className="h2__ml">ശാഖകൾ</Ml>
          </h2>
          <Link to="/branches" className="link-more">
            All branch details
          </Link>
        </div>
        <div className="branch-strip__track">
          <span className="branch-strip__route" aria-hidden="true" />
          <ul className="branch-strip__list">
            {BRANCHES.map((b, i) => (
              <li key={b.name} className="branch-strip__item">
                <span className="branch-strip__head" aria-hidden="true">
                  <span className="branch-strip__pin">
                    <Icon name="pin" size={22} />
                  </span>
                  <span className="branch-strip__no">{String(i + 1).padStart(2, "0")}</span>
                </span>
                <span className="branch-strip__name">
                  {b.name}
                  {b.nameMl && <Ml className="branch-strip__ml">{b.nameMl}</Ml>}
                </span>
                {b.hours && <OpenBadge hours={b.hours} />}
                {b.phone && (
                  <a href={telHref(b.phone)} className="branch-strip__tel">
                    <Icon name="phone" size={16} /> {b.phone}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  useScrollReveal();
  return (
    <>
      <Hero />
      <QuickServices />
      <Facts />
      <AboutAndServices />
      <RatesAndCalc />
      <EnergyPath />
      <BranchStrip />
      <NewsTeaser />
      <ContactBand />
    </>
  );
}

import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import StatNumber from "../components/StatNumber";
import SpotlightCard from "../components/reactbits/SpotlightCard";
import Magnet from "../components/reactbits/Magnet";
import ShinyText from "../components/reactbits/ShinyText";
import GlareHover from "../components/reactbits/GlareHover";
import AnimatedContent from "../components/reactbits/AnimatedContent";
import Icon from "../components/Icon";
import SolarScene from "../components/SolarScene";
import ContactBand from "../components/ContactBand";
import { Ml } from "../components/bits";
import NewsCard from "../components/NewsCard";
import { BANK, EV, NEWS, SERVICES } from "../data/site";
import { gsap, MOTION_OK, useGSAP } from "../lib/gsap";
import { useScrollReveal } from "../lib/useScrollReveal";

const SLIDES = [
  {
    key: "photo",
    label: "Photo of the bank’s EV charging station at Lakkidi Koottupatha",
  },
  {
    key: "art",
    label: "Illustration: solar energy to the charger to your vehicle",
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
        gsap
          .timeline({ defaults: { ease: "power4.out" } })
          .from(
            ".hero__media",
            {
              clipPath: "inset(0 0 0 100%)",
              duration: 1.4,
              ease: "expo.inOut",
            },
            0,
          )
          .from(
            ".hero__line > span",
            { yPercent: 105, duration: 1, stagger: 0.12 },
            0.2,
          )
          .from(".hero__est", { autoAlpha: 0, x: -12, duration: 0.6 }, 0.3)
          .from(
            ".hero__sub, .hero__en",
            { autoAlpha: 0, y: 14, duration: 0.7, stagger: 0.08 },
            0.7,
          )
          .from(
            ".hero__cta > *",
            { autoAlpha: 0, y: 12, duration: 0.6, stagger: 0.08 },
            0.9,
          )
          .from(
            ".hero__panel > *",
            {
              autoAlpha: 0,
              x: 24,
              duration: 0.7,
              stagger: 0.12,
              ease: "power3.out",
            },
            1.1,
          )
          .fromTo(
            ".hero__ring-arc circle",
            { drawSVG: "0% 0%" },
            { drawSVG: "0% 87.5%", duration: 1.4, ease: "power2.inOut" },
            1.3,
          );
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
        <div
          className={`hero__slide${active === 0 ? " is-active" : ""}`}
          role="group"
          aria-roledescription="slide"
          aria-label={`1 of 2: ${SLIDES[0].label}`}
          aria-hidden={active !== 0}
        >
          <img
            src={`${import.meta.env.BASE_URL}images/ev-station.jpg`}
            width={744}
            height={350}
            fetchPriority="high"
            decoding="async"
            alt="The SRK SCB EV charging station canopy with a Zeon fast charger, behind the bank's Lakkidi branch"
          />
        </div>
        <div
          className={`hero__slide hero__slide--art${active === 1 ? " is-active" : ""}`}
          role="group"
          aria-roledescription="slide"
          aria-label={`2 of 2: ${SLIDES[1].label}`}
          aria-hidden={active !== 1}
        >
          <SolarScene delay={0.4} />
        </div>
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
        <p className="hero__panel-title">
          <ShinyText
            color="currentColor"
            shineColor="#e9c97a"
            speed={3.2}
            delay={2}
          >
            Solar based EV charging station
          </ShinyText>
        </p>
        <div className="hero__pill">
          <Icon name="bolt" size={30} />
          <span>
            <strong>{BANK.evPowerKw} kW</strong>
            <small>Super fast charging</small>
          </span>
        </div>
        <div className="hero__ring">
          <svg
            className="hero__ring-arc"
            viewBox="0 0 168 168"
            aria-hidden="true"
          >
            <circle
              cx="84"
              cy="84"
              r="80"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="440 63"
              transform="rotate(-70 84 84)"
            />
          </svg>
          <Icon name="clock" size={30} />
          <span>
            <strong>24 hr</strong>
            <small>
              Service, every day
              <br />
              <Ml>എല്ലാ ദിവസവും</Ml>
            </small>
          </span>
        </div>
      </aside>
    </section>
  );
}

function QuickServices() {
  return (
    <section className="quick" aria-label="Services">
      <div className="container">
        <ul className="quick__list">
          {SERVICES.map((s) => (
            <li key={s.key}>
              <Link to={s.to} className="quick__item">
                <span className="quick__icon">
                  <Icon name={s.key} size={30} />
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

function Facts() {
  return (
    <section className="facts" aria-label="The bank in numbers">
      <div className="container facts__row">
        <div className="fact">
          <span className="fact__num">{BANK.established}</span>
          <span className="fact__label">
            <Ml>സ്ഥാപിതം</Ml> Established
          </span>
        </div>
        <div className="fact">
          <span className="fact__num">
            <StatNumber value={BANK.years} duration={1.6} />
          </span>
          <span className="fact__label">
            <Ml>വർഷങ്ങളുടെ സേവനം</Ml> Years of service
          </span>
        </div>
        <div className="fact">
          <span className="fact__num">
            <StatNumber value={BANK.branches} duration={1.2} />
          </span>
          <span className="fact__label">
            <Ml>ശാഖകൾ</Ml> Branches
          </span>
        </div>
        <div className="fact">
          <span className="fact__num">
            <StatNumber value={BANK.evPowerKw} duration={1.4} suffix=" kW" />
          </span>
          <span className="fact__label">
            <Ml>സോളാർ ഇ.വി. ചാർജിംഗ്</Ml> Solar EV charging
          </span>
        </div>
      </div>
    </section>
  );
}

const KEY_SERVICES = [
  {
    icon: "deposits",
    title: "Deposit Schemes",
    ml: "നിക്ഷേപ പദ്ധതികൾ",
    text: "Secure and growth-oriented savings plans.",
    to: "/services#deposits",
  },
  {
    icon: "loans",
    title: "Loan Facilities",
    ml: "വായ്പകൾ",
    text: "For individuals, business and community needs.",
    to: "/services#loans",
  },
  {
    icon: "ev",
    title: "EV Charging Station",
    ml: "ഇ.വി. ചാർജിംഗ്",
    text: "Solar powered, 60 kW fast charging.",
    to: "/ev-charging",
  },
  {
    icon: "membership",
    title: "Community Services",
    ml: "സാമൂഹിക സേവനങ്ങൾ",
    text: "Initiatives for sustainable local development.",
    to: "/services#solar",
  },
] as const;

function AboutAndServices() {
  return (
    <section className="section">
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
            <span className="branches-card__dots" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((i) => (
                <i key={i} />
              ))}
            </span>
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
            stagger={0.1}
            distance={48}
            duration={0.9}
            ease="power3.out"
            threshold={0.15}
          >
            {KEY_SERVICES.map((s) => (
              <Link key={s.title} to={s.to} className="key-link">
                <SpotlightCard
                  className="key-card"
                  theme="light"
                  spotlightColor="rgba(125, 22, 33, 0.28)"
                  spotlightSize={260}
                >
                  <Icon name={s.icon} size={34} className="key-card__icon" />
                  <span className="key-card__title">{s.title}</span>
                  <Ml className="key-card__ml">{s.ml}</Ml>
                  <span className="key-card__text">{s.text}</span>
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
            src={`${import.meta.env.BASE_URL}images/ev-station.jpg`}
            width={744}
            height={350}
            loading="lazy"
            decoding="async"
            alt="The SRK SCB EV charging station canopy with a Zeon fast charger, behind the bank's Lakkidi branch"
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

export default function Home() {
  useScrollReveal();
  return (
    <>
      <Hero />
      <QuickServices />
      <Facts />
      <AboutAndServices />
      <EnergyPath />
      <NewsTeaser />
      <ContactBand />
    </>
  );
}

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Ml } from "./bits";
import Icon from "./Icon";
import { gsap, MOTION_OK, useGSAP } from "../lib/gsap";

type Milestone = { year: string; title: string; ml: string; text: string };

const STEP_MS = 5200;
const W = 1000;
const H = 540;

/* ---------- The road: a gold ribbon lying on a floor, seen in perspective ----------
 * The ribbon is laid out on a flat floor (x left–right, z near–far, each -1…1): a small loop at the back,
 * then one wide sweep round the front that curls inward at the end. Each frame it is projected through a
 * simple camera, so near parts are wider and lower and far parts narrow and higher, like a real 3D view. */
const FLOOR: [number, number][] = [
  [-0.32, 0.86],
  [0.25, 0.98],
  [0.82, 0.86],
  [0.92, 0.62],
  [0.55, 0.5],
  [0.05, 0.55],
  [-0.48, 0.45],
  [-0.92, 0.05],
  [-0.78, -0.62],
  [-0.1, -0.92],
  [0.62, -0.72],
  [0.88, -0.25],
  [0.38, -0.08],
];
const HALF_WIDTH = 0.075;
const SAMPLES = 260;

function buildTrack() {
  // Catmull-Rom through the floor points, then resampled at equal steps of length.
  const dense: [number, number][] = [];
  const P = FLOOR;
  for (let i = 0; i < P.length - 1; i++) {
    const p0 = P[Math.max(i - 1, 0)];
    const p1 = P[i];
    const p2 = P[i + 1];
    const p3 = P[Math.min(i + 2, P.length - 1)];
    for (let k = 0; k < 40; k++) {
      const t = k / 40;
      const t2 = t * t;
      const t3 = t2 * t;
      const f = (a: number, b: number, c: number, d: number) =>
        0.5 *
        (2 * b +
          (-a + c) * t +
          (2 * a - 5 * b + 4 * c - d) * t2 +
          (-a + 3 * b - 3 * c + d) * t3);
      dense.push([
        f(p0[0], p1[0], p2[0], p3[0]),
        f(p0[1], p1[1], p2[1], p3[1]),
      ]);
    }
  }
  dense.push(P[P.length - 1]);
  const cum = [0];
  for (let i = 1; i < dense.length; i++)
    cum.push(
      cum[i - 1] +
        Math.hypot(
          dense[i][0] - dense[i - 1][0],
          dense[i][1] - dense[i - 1][1],
        ),
    );
  const total = cum[cum.length - 1];
  const pts: [number, number][] = [];
  let j = 0;
  for (let s = 0; s < SAMPLES; s++) {
    const target = (s / (SAMPLES - 1)) * total;
    while (j < cum.length - 2 && cum[j + 1] < target) j++;
    const u = (target - cum[j]) / (cum[j + 1] - cum[j] || 1);
    pts.push([
      dense[j][0] + (dense[j + 1][0] - dense[j][0]) * u,
      dense[j][1] + (dense[j + 1][1] - dense[j][1]) * u,
    ]);
  }
  const normals = pts.map((_, i) => {
    const a = pts[Math.max(i - 1, 0)];
    const b = pts[Math.min(i + 1, pts.length - 1)];
    const dx = b[0] - a[0];
    const dz = b[1] - a[1];
    const l = Math.hypot(dx, dz) || 1;
    return [-dz / l, dx / l] as [number, number];
  });
  return { pts, normals };
}
const TRACK = buildTrack();

type Cam = { yaw: number; tilt: number };
const BASE_CAM: Cam = { yaw: -0.12, tilt: 0.62 };
const FOCAL = 3.2;

function project(x: number, z: number, cam: Cam) {
  const cy = Math.cos(cam.yaw);
  const sy = Math.sin(cam.yaw);
  const X = x * cy - z * sy;
  const Z = x * sy + z * cy;
  const s = FOCAL / (FOCAL + Z * Math.cos(cam.tilt));
  return [X * s, -Z * Math.sin(cam.tilt) * s, s] as const;
}

// Fit the base view into the drawing, leaving room above for the year flags.
const FIT = (() => {
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  TRACK.pts.forEach(([x, z], i) => {
    const [nx, nz] = TRACK.normals[i];
    for (const sgn of [-1, 1]) {
      const [px, py] = project(
        x + nx * HALF_WIDTH * sgn,
        z + nz * HALF_WIDTH * sgn,
        BASE_CAM,
      );
      minX = Math.min(minX, px);
      maxX = Math.max(maxX, px);
      minY = Math.min(minY, py);
      maxY = Math.max(maxY, py);
    }
  });
  const padX = 70;
  const top = 110;
  const bottom = 40;
  const k = Math.min(
    (W - 2 * padX) / (maxX - minX),
    (H - top - bottom) / (maxY - minY),
  );
  return { k, ox: (W - (maxX - minX) * k) / 2 - minX * k, oy: top - minY * k };
})();

function screen(x: number, z: number, cam: Cam) {
  const [px, py, s] = project(x, z, cam);
  return [px * FIT.k + FIT.ox, py * FIT.k + FIT.oy, s] as const;
}

/** Outline of the ribbon from sample a to sample b, as an SVG path. */
function ribbon(a: number, b: number, cam: Cam, dy = 0) {
  if (b - a < 1) return "";
  const left: string[] = [];
  const right: string[] = [];
  for (let i = a; i <= b; i++) {
    const [x, z] = TRACK.pts[i];
    const [nx, nz] = TRACK.normals[i];
    const [lx, ly] = screen(x + nx * HALF_WIDTH, z + nz * HALF_WIDTH, cam);
    const [rx, ry] = screen(x - nx * HALF_WIDTH, z - nz * HALF_WIDTH, cam);
    left.push(`${lx.toFixed(1)} ${(ly + dy).toFixed(1)}`);
    right.push(`${rx.toFixed(1)} ${(ry + dy).toFixed(1)}`);
  }
  return `M${left.join("L")}L${right.reverse().join("L")}Z`;
}

const sampleAt = (f: number) =>
  Math.round(Math.min(Math.max(f, 0), 1) * (SAMPLES - 1));

/**
 * History roadmap in 3D: a textured gold ribbon winds across a dark stage, each year raised on a small flag.
 * On first view the ribbon unrolls; then a gold light travels along it from year to year, lighting the road
 * behind it, while the view sways gently. The story panel below follows the light and loops after "Today".
 * Hover, focus or a click pauses it; arrow keys, the flags and the buttons move by hand. With reduced motion
 * the scene is drawn still and nothing moves on its own.
 */
export default function HistoryTimeline({
  items,
}: {
  items: readonly Milestone[];
}) {
  const root = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const base = useRef<SVGPathElement>(null);
  const edge = useRef<SVGPathElement>(null);
  const lit = useRef<SVGPathElement>(null);
  const flags = useRef<(HTMLButtonElement | null)[]>([]);
  const light = useRef<HTMLSpanElement>(null);
  const tween = useRef<gsap.core.Tween | null>(null);
  const state = useRef({ progress: 0, reveal: 1, t: 0 });
  const [active, setActive] = useState(0);
  const [hold, setHold] = useState(false);
  const [inView, setInView] = useState(false);
  const [motionOk] = useState(
    () => typeof window !== "undefined" && window.matchMedia(MOTION_OK).matches,
  );
  // Without motion the scene starts complete; with motion it unrolls on first view.
  const [ready, setReady] = useState(() => !motionOk);
  const n = items.length;
  const stopAt = (i: number) => (n > 1 ? i / (n - 1) : 0);
  const playing = motionOk && ready && !hold && inView;

  // Draw one frame of the scene from the current camera, reveal and progress.
  const draw = useRef<() => void>(() => {});
  useLayoutEffect(() => {
    draw.current = () => {
      const { progress, reveal, t } = state.current;
      const cam: Cam = motionOk
        ? {
            yaw: BASE_CAM.yaw + Math.sin(t / 7000) * 0.07,
            tilt: BASE_CAM.tilt + Math.sin(t / 9000 + 1) * 0.035,
          }
        : BASE_CAM;
      const end = sampleAt(reveal);
      base.current?.setAttribute("d", ribbon(0, end, cam));
      edge.current?.setAttribute("d", ribbon(0, end, cam, 9));
      lit.current?.setAttribute(
        "d",
        ribbon(0, Math.min(sampleAt(progress), end), cam),
      );
      items.forEach((_, i) => {
        const el = flags.current[i];
        if (!el) return;
        const [x, z] = TRACK.pts[sampleAt(stopAt(i))];
        const [sx, sy, s] = screen(x, z, cam);
        el.style.left = `${(sx / W) * 100}%`;
        el.style.top = `${(sy / H) * 100}%`;
        el.style.zIndex = String(Math.round(sy));
        el.style.setProperty("--depth", (0.78 + (s - 0.75) * 0.9).toFixed(3));
        el.style.opacity = reveal >= stopAt(i) - 0.001 ? "1" : "0";
      });
      const l = light.current;
      if (l) {
        const [x, z] = TRACK.pts[sampleAt(progress)];
        const [sx, sy] = screen(x, z, cam);
        l.style.left = `${(sx / W) * 100}%`;
        l.style.top = `${(sy / H) * 100}%`;
        l.style.opacity = reveal >= 1 ? "1" : "0";
      }
    };
  });

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), {
      threshold: 0.3,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // First view: the ribbon unrolls from 1941 to Today, flags rising as it reaches them.
  useEffect(() => {
    if (!motionOk) {
      state.current.reveal = 1;
      draw.current();
      return;
    }
    state.current.reveal = 0;
    draw.current();
    if (!inView || ready) return;
    const tw = gsap.to(state.current, {
      reveal: 1,
      duration: 2.2,
      ease: "power2.inOut",
      onComplete: () => setReady(true),
    });
    return () => {
      tw.kill();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, motionOk]);

  // The view sways slowly while the section is on screen.
  useEffect(() => {
    if (!motionOk || !inView) return;
    let raf = 0;
    const tick = (now: number) => {
      state.current.t = now;
      draw.current();
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [motionOk, inView]);

  // One journey per milestone: the light runs to the next year, lighting the road, then the next year opens.
  useEffect(() => {
    state.current.progress = stopAt(active);
    draw.current();
    if (!motionOk) return;
    const next = active < n - 1 ? stopAt(active + 1) : stopAt(active);
    const tw = gsap.to(state.current, {
      progress: next,
      duration: STEP_MS / 1000,
      ease: "power1.inOut",
      paused: true,
      onComplete: () => setActive((i) => (i + 1) % n),
    });
    tween.current = tw;
    return () => {
      tw.kill();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, n, motionOk]);

  useEffect(() => {
    const tw = tween.current;
    if (!tw) return;
    if (playing) tw.play();
    else tw.pause();
  }, [playing, active]);

  // Keep the active flag in view on narrow screens, without moving the page itself
  useEffect(() => {
    const sc = scroller.current;
    const btn = flags.current[active];
    if (!sc || !btn || sc.scrollWidth <= sc.clientWidth) return;
    sc.scrollTo({
      left: btn.offsetLeft - sc.clientWidth / 2,
      behavior: motionOk ? "smooth" : "auto",
    });
  }, [active, motionOk]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap
          .timeline()
          .from(".htl__big", {
            yPercent: 55,
            autoAlpha: 0,
            clipPath: "inset(0 0 100% 0)",
            duration: 0.8,
            ease: "power4.out",
            clearProps: "clipPath",
          })
          .from(
            ".htl__detail > *",
            {
              y: 16,
              autoAlpha: 0,
              duration: 0.6,
              ease: "power3.out",
              stagger: 0.07,
            },
            0.12,
          );
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [active] },
  );

  const go = (i: number) => setActive(((i % n) + n) % n);
  const m = items[active];

  return (
    <div
      ref={root}
      className="htl"
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setHold(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          go(active + 1);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          go(active - 1);
        }
      }}
    >
      <div ref={scroller} className="htl__scroller">
        <div className="rm3" style={{ aspectRatio: `${W} / ${H}` }}>
          <svg
            className="rm3__svg"
            viewBox={`0 0 ${W} ${H}`}
            aria-hidden="true"
            focusable="false"
          >
            <defs>
              <linearGradient id="rm3-gold" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" style={{ stopColor: "var(--gold)" }} />
                <stop
                  offset="0.45"
                  style={{ stopColor: "var(--gold-bright)" }}
                />
                <stop
                  offset="0.7"
                  style={{ stopColor: "rgb(232, 196, 120)" }}
                />
                <stop offset="1" style={{ stopColor: "var(--gold)" }} />
              </linearGradient>
              <linearGradient id="rm3-lit" x1="0" y1="0" x2="1" y2="0.6">
                <stop offset="0" style={{ stopColor: "var(--gold-bright)" }} />
                <stop
                  offset="0.5"
                  style={{ stopColor: "rgb(244, 220, 160)" }}
                />
                <stop offset="1" style={{ stopColor: "var(--gold-bright)" }} />
              </linearGradient>
              {/* a fine brushed grain, like gold leaf */}
              <filter id="rm3-grain" x="0" y="0" width="100%" height="100%">
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.9 0.08"
                  numOctaves="2"
                  seed="7"
                  result="noise"
                />
                <feColorMatrix
                  in="noise"
                  type="matrix"
                  values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0.55 0 0 0 -0.18"
                  result="dark"
                />
                <feComposite
                  in="dark"
                  in2="SourceGraphic"
                  operator="in"
                  result="grain"
                />
                <feMerge>
                  <feMergeNode in="SourceGraphic" />
                  <feMergeNode in="grain" />
                </feMerge>
              </filter>
            </defs>
            <path ref={edge} className="rm3__edge" />
            <g filter="url(#rm3-grain)">
              <path ref={base} className="rm3__road" fill="url(#rm3-gold)" />
              <path ref={lit} className="rm3__lit" fill="url(#rm3-lit)" />
            </g>
          </svg>
          {items.map((t, i) => (
            <button
              key={t.year}
              ref={(el) => {
                flags.current[i] = el;
              }}
              type="button"
              className={`rm3__stop${i === active ? " is-active" : ""}${i < active ? " is-past" : ""}`}
              aria-current={i === active ? "step" : undefined}
              aria-controls="htl-panel"
              onClick={() => go(i)}
            >
              <span className="rm3__tag">{t.year}</span>
              <span className="rm3__stem" aria-hidden="true" />
              <span className="rm3__dot" aria-hidden="true" />
              <span className="sr-only">{t.title}</span>
            </button>
          ))}
          <span ref={light} className="rm3__light" aria-hidden="true" />
        </div>
      </div>

      <div id="htl-panel" className="htl__panel">
        <p className="htl__big" aria-hidden="true">
          {m.year}
        </p>
        <div className="htl__detail">
          <p className="htl__count">
            {String(active + 1).padStart(2, "0")}{" "}
            <span>/ {String(n).padStart(2, "0")}</span>
          </p>
          <h3 className="htl__title">
            <span className="sr-only">{m.year}: </span>
            {m.title}
          </h3>
          <Ml as="p" className="htl__ml">
            {m.ml}
          </Ml>
          <p className="htl__text">{m.text}</p>
          <div className="htl__nav">
            <button
              type="button"
              className="htl__btn htl__btn--prev"
              onClick={() => go(active - 1)}
              aria-label="Previous year"
            >
              <Icon name="arrow" size={18} />
            </button>
            <button
              type="button"
              className="htl__btn"
              onClick={() => go(active + 1)}
              aria-label="Next year"
            >
              <Icon name="arrow" size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

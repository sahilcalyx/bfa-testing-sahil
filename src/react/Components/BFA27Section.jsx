"use client";

import { useEffect, useRef, useState } from "react";
import { Handshake, Medal, TrendingUp, Users } from "lucide-react";
import DataConfluenceHero from "@/components/ui/data-confluence-hero";

const PARTICLES = [
  { x: -54, rise: 150, size: 5, dur: 2.4, delay: 0 },
  { x: -32, rise: 190, size: 3.5, dur: 2.6, delay: 0.05 },
  { x: -18, rise: 120, size: 4.5, dur: 2.2, delay: 0.12 },
  { x: -8, rise: 210, size: 3, dur: 2.8, delay: 0.08 },
  { x: 10, rise: 140, size: 5, dur: 2.3, delay: 0 },
  { x: 24, rise: 180, size: 3.5, dur: 2.5, delay: 0.16 },
  { x: 42, rise: 160, size: 4.5, dur: 2.4, delay: 0.06 },
  { x: 58, rise: 200, size: 3, dur: 2.7, delay: 0.18 },
  { x: -46, rise: 230, size: 3, dur: 2.9, delay: 0.1 },
  { x: 32, rise: 240, size: 3, dur: 2.8, delay: 0.14 },
  { x: -24, rise: 100, size: 5.5, dur: 2.1, delay: 0.02 },
  { x: 16, rise: 260, size: 3, dur: 3, delay: 0.2 },
];

const KEY_POINTS = [
  { id: "", label: "1-2-1 meetings" },
  { id: "", label: "Exhibit space" },
  { id: "", label: "Brand-building" },
  { id: "", label: "Networking sessions" },
  { id: "", label: "Thought-leadership" },
  { id: "", label: "Lead generation" },
];

const ATTEND_POINTS = [
  {
    title: "Connect",
    copy: "Engage with the leaders and innovators shaping finance.",
    Icon: Users,
  },
  {
    title: "Collaborate",
    copy: "Build meaningful partnerships and unlock new business opportunities.",
    Icon: Handshake,
  },
  {
    title: "Elevate",
    copy: "Amplify your brand presence and industry influence.",
    Icon: TrendingUp,
  },
  {
    title: "Celebrate",
    copy: "Recognise excellence and the innovations driving progress.",
    Icon: Medal,
  },
];

/**
 * Home “Looking ahead / Why attend” band for BFA 2027.
 * The confluence hero carries the original copy. The six attendance
 * points ride the streams as tags, in navy and gold.
 */
const MOBILE_MQ = "(max-width: 767px)";
/** Let confluence trails establish before the trophy rises. */
const MOBILE_TRAILS_MS = 1300;
/** Matches `.bfa27-trophy` transform duration (+ small settle). */
const MOBILE_TROPHY_MS = 1850;
/** Brief beat after trophy before the copy panel fades in. */
const MOBILE_COPY_GAP_MS = 280;

const renderAttendPoints = () => (
  <div className="bfa27-copy-panel">
    {ATTEND_POINTS.map(({ title, copy, Icon }) => (
      <article key={title} className="bfa27-copy-point">
        <span className="bfa27-copy-icon" aria-hidden="true">
          <Icon strokeWidth={1.6} />
        </span>
        <div className="bfa27-copy-text">
          <p>{title}</p>
          <span className="bfa27-pill-copy">{copy}</span>
        </div>
      </article>
    ))}
  </div>
);

const BFA27Section = () => {
  const stageRef = useRef(null);
  const [shown, setShown] = useState(false);
  const [copyReady, setCopyReady] = useState(false);

  useEffect(() => {
    const node = stageRef.current;
    if (!node) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setShown(true);
      setCopyReady(true);
      return;
    }

    let trophyTimer = 0;
    let copyTimer = 0;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();

        const mobile = window.matchMedia(MOBILE_MQ).matches;
        if (!mobile) {
          setShown(true);
          setCopyReady(true);
          return;
        }

        // Mobile sequence: trails (already running) → trophy → black copy panel
        trophyTimer = window.setTimeout(() => setShown(true), MOBILE_TRAILS_MS);
        copyTimer = window.setTimeout(
          () => setCopyReady(true),
          MOBILE_TRAILS_MS + MOBILE_TROPHY_MS + MOBILE_COPY_GAP_MS
        );
      },
      { threshold: 0.28 }
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      window.clearTimeout(trophyTimer);
      window.clearTimeout(copyTimer);
    };
  }, []);

  return (
    <>
      <style>{`
        .bfa27-hero,
        .bfa27-hero p,
        .bfa27-hero a,
        .bfa27-hero strong,
        .bfa27-mobile-points,
        .bfa27-mobile-points p {
          font-family: "Manrope", "Segoe UI", system-ui, sans-serif !important;
        }
        .bfa27-hero > .relative {
          padding-bottom: 1.15rem !important;
          min-width: 0;
          max-width: 100%;
          box-sizing: border-box;
        }
        .bfa27-hero {
          --color-background: #0e103d;
          --color-foreground: #fffceb;
          --background: 238 63% 15%;
          --foreground: 48 100% 97%;
          --primary: 40 68% 62%;
          --primary-foreground: 240 47% 5%;
          --muted: 238 36% 18%;
          --muted-foreground: 46 42% 80%;
          --border: 40 34% 46%;
          --ring: 40 68% 62%;
          background-color: #0e103d !important;
          color: #fffceb !important;
          min-width: 0;
          max-width: 100%;
          box-sizing: border-box;
        }
        .bfa27-hero h1,
        .bfa27-hero h1 span {
          font-family: "GoudyOldStyle", "Palatino Linotype", "Book Antiqua", serif !important;
          font-weight: 700 !important;
          font-synthesis: weight !important;
          line-height: 0.95 !important;
        }
        .bfa27-hero h1 {
          color: #fffceb !important;
          margin: 0 !important;
        }
        .bfa27-hero h1 > span:nth-child(2),
        .bfa27-hero h1 > span:nth-child(2) span {
          color: #e0b45a !important;
        }
        .bfa27-hero p {
          margin: 0 !important;
        }
        .bfa27-hero p.font-mono {
          font-family: "Manrope", "Segoe UI", system-ui, sans-serif !important;
          text-transform: uppercase !important;
          letter-spacing: 0.18em !important;
          font-size: 0.75rem !important;
          font-weight: 700 !important;
          line-height: 1.3 !important;
        }
        .bfa27-hero [data-dch-copy] {
          max-width: none !important;
          width: 100% !important;
          min-width: 0 !important;
          box-sizing: border-box !important;
          color: rgba(255, 252, 235, 0.82) !important;
          font-size: 0.875rem !important;
          line-height: 1.55 !important;
          font-weight: 500 !important;
        }
        .bfa27-copy-panel {
          display: grid;
          grid-template-columns: 1fr;
          gap: 0.75rem;
          width: 100%;
          max-width: 100%;
          min-width: 0;
          margin: 0;
          padding: 0;
          border: 0;
          background: transparent;
          box-shadow: none;
          box-sizing: border-box;
        }
        .bfa27-copy-point {
          display: grid;
          grid-template-columns: auto minmax(0, 1fr);
          align-items: center;
          gap: 0.85rem 1rem;
          min-width: 0;
          margin: 0;
          padding: 0.85rem 1rem;
          border: 1px solid rgba(212, 176, 106, 0.42);
          border-radius: 1.15rem;
          background: rgba(8, 11, 28, 0.72);
          box-shadow: inset 0 1px 0 rgba(255, 236, 196, 0.08);
        }
        .bfa27-copy-icon {
          display: grid;
          place-items: center;
          width: 3.15rem;
          height: 3.15rem;
          border: 1.5px solid #d4b06a;
          border-radius: 999px;
          background: rgba(14, 16, 61, 0.9);
          color: #e0b45a;
        }
        .bfa27-copy-icon svg {
          width: 1.35rem;
          height: 1.35rem;
        }
        .bfa27-copy-text {
          min-width: 0;
        }
        .bfa27-copy-panel p {
          margin: 0 0 0.2rem !important;
          color: #f4e7c8 !important;
          font-family: "Manrope", "Segoe UI", system-ui, sans-serif !important;
          font-size: 0.78rem !important;
          font-weight: 700 !important;
          letter-spacing: 0.14em !important;
          line-height: 1.2 !important;
          text-align: left;
          text-transform: uppercase;
        }
        .bfa27-pill-copy {
          display: block;
          margin: 0;
          color: rgba(255, 252, 235, 0.86) !important;
          font-family: "Manrope", "Segoe UI", system-ui, sans-serif !important;
          font-size: 0.95rem !important;
          font-weight: 500 !important;
          letter-spacing: 0 !important;
          line-height: 1.4 !important;
          text-align: left;
          text-transform: none !important;
        }
        .bfa27-hero [data-dch-copy] strong {
          color: #e0b45a !important;
          font-weight: 700 !important;
        }
        .bfa27-mobile-points {
          display: none;
        }
        /* Mobile only — desktop / laptop layout unchanged.
           The confluence stage keeps the title, streams and trophy.
           The four points render underneath, outside that canvas. */
        @media (max-width: 767px) {
          /* Fixed height keeps the canvas scale predictable, so the trophy
             can sit on the vanishing point (50% + 107px, 198px down). */
          .bfa27-stage {
            height: 430px;
            overflow: hidden;
          }
          .bfa27-stage::after {
            content: "";
            position: absolute;
            left: 0;
            right: 0;
            bottom: 0;
            height: 70px;
            z-index: 9;
            background: linear-gradient(to bottom, rgba(14, 16, 61, 0), #0e103d);
            pointer-events: none;
          }
          .bfa27-hero {
            height: 100% !important;
            min-height: 0 !important;
            max-height: none !important;
            overflow: hidden !important;
          }
          .bfa27-hero > .relative {
            padding: 1.35rem 1.15rem 1rem !important;
            justify-content: flex-start !important;
            gap: 0 !important;
            width: 100% !important;
            max-width: 100% !important;
            min-width: 0 !important;
            height: 100%;
            box-sizing: border-box !important;
          }
          .bfa27-hero h1 {
            font-size: clamp(1.85rem, 8.2vw, 2.35rem) !important;
            max-width: calc(100% - 6.5rem) !important;
          }
          .bfa27-hero [data-dch-copy] {
            display: none !important;
          }
          .bfa27-mobile-points {
            display: block;
            position: relative;
            z-index: 2;
            box-sizing: border-box;
            width: 100%;
            margin: 0;
            padding: 0.4rem 1.15rem 2.5rem;
            background: #0e103d;
            color: #fffceb;
            opacity: 0;
            transform: translateY(1.25rem);
            filter: blur(6px);
            pointer-events: none;
            transition:
              opacity 0.95s cubic-bezier(0.22, 1, 0.36, 1),
              transform 0.95s cubic-bezier(0.22, 1, 0.36, 1),
              filter 0.95s ease;
          }
          .bfa27-mobile-points.is-in {
            opacity: 1;
            transform: translateY(0);
            filter: blur(0);
            pointer-events: auto;
          }
          .bfa27-mobile-points .bfa27-copy-panel {
            grid-template-columns: 1fr !important;
            width: 100% !important;
            max-width: 100% !important;
            gap: 0.7rem !important;
          }
          .bfa27-mobile-points .bfa27-copy-point {
            padding: 0.85rem 0.9rem;
            gap: 0.8rem;
          }
          .bfa27-mobile-points .bfa27-copy-icon {
            width: 2.75rem;
            height: 2.75rem;
          }
          .bfa27-mobile-points .bfa27-pill-copy {
            font-size: 0.9rem !important;
            line-height: 1.45 !important;
          }
        }
        @media (max-width: 767px) and (prefers-reduced-motion: reduce) {
          .bfa27-mobile-points {
            opacity: 1 !important;
            transform: none !important;
            filter: none !important;
            pointer-events: auto !important;
            transition: none !important;
          }
        }
        @media (min-width: 768px) {
          .bfa27-copy-panel {
            grid-template-columns: 1fr 1fr;
            gap: 0.85rem 1rem;
          }
        }
        @media (min-width: 1100px) {
          .bfa27-hero [data-dch-copy] {
            font-size: 0.9375rem !important;
          }
          .bfa27-copy-panel {
            gap: 0.95rem 1.15rem;
          }
          .bfa27-pill-copy {
            font-size: 1rem !important;
          }
        }
        .bfa27-stage {
          position: relative;
        }
        .bfa27-trophy-anchor {
          position: absolute;
          z-index: 8;
          left: 63%;
          bottom: 62%;
          width: 200px;
          height: 280px;
          transform: translateX(-50%);
          pointer-events: none;
          user-select: none;
        }
        .bfa27-trophy-word {
          position: absolute;
          left: 50%;
          top: 36%;
          z-index: 0;
          display: grid;
          grid-template-columns: auto 108px auto;
          align-items: center;
          column-gap: 14px;
          row-gap: 0.12em;
          width: max-content;
          margin: 0;
          transform: translate(-50%, calc(-50% + 46px));
          opacity: 0;
          font-family: "GoudyOldStyle", "Palatino Linotype", "Book Antiqua", serif !important;
          font-weight: 700;
          font-size: clamp(1.7rem, 2.35vw, 2.85rem);
          line-height: 0.95;
          letter-spacing: 0.04em;
          color: rgba(176, 180, 188, 0.92);
          text-shadow: none;
          pointer-events: none;
          white-space: nowrap;
          transition:
            transform 1.45s cubic-bezier(0.16, 1, 0.3, 1) 0.28s,
            opacity 1.25s ease 0.28s;
        }
        .bfa27-trophy-word span:nth-child(1) { grid-column: 1; grid-row: 1; text-align: right; }
        .bfa27-trophy-word span:nth-child(2) { grid-column: 3; grid-row: 1; text-align: left; }
        .bfa27-trophy-word span:nth-child(3) { grid-column: 1; grid-row: 2; text-align: right; }
        .bfa27-trophy-word span:nth-child(4) { grid-column: 3; grid-row: 2; text-align: left; }
        .bfa27-trophy-anchor.is-shown .bfa27-trophy-word {
          transform: translate(-50%, -50%);
          opacity: 0.55;
        }
        .bfa27-trophy-baseglow {
          position: absolute;
          left: 50%;
          bottom: -6px;
          z-index: 0;
          width: 240px;
          height: 130px;
          transform: translateX(-50%) scaleY(0.6);
          transform-origin: center bottom;
          background: radial-gradient(
            ellipse 48% 78% at 50% 100%,
            rgba(255, 228, 160, 0.92) 0%,
            rgba(224, 168, 62, 0.5) 26%,
            rgba(176, 112, 36, 0.16) 52%,
            transparent 74%
          );
          filter: blur(8px);
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.9s ease 0.45s, transform 1.1s cubic-bezier(0.16, 1, 0.3, 1) 0.35s;
        }
        .bfa27-trophy-anchor.is-shown .bfa27-trophy-baseglow {
          opacity: 1;
          transform: translateX(-50%) scaleY(1);
        }
        .bfa27-trophy-clip {
          position: absolute;
          inset: 0;
          z-index: 1;
          overflow: hidden;
        }
        .bfa27-trophy {
          position: absolute;
          left: 50%;
          bottom: 0;
          height: 280px;
          width: auto;
          max-width: none;
          transform: translateX(-50%) scale(0.18);
          transform-origin: center bottom;
          opacity: 0;
          transition:
            transform 1.7s cubic-bezier(0.16, 1, 0.3, 1),
            opacity 0.7s ease;
        }
        .bfa27-trophy-anchor.is-shown .bfa27-trophy {
          transform: translateX(-50%) scale(1);
          opacity: 1;
        }
        .bfa27-trophy {
          filter:
            drop-shadow(0 16px 14px rgba(5, 6, 14, 0.55))
            drop-shadow(0 0 10px rgba(255, 228, 196, 0.16));
        }
        .bfa27-trophy-shadow {
          position: absolute;
          left: 50%;
          bottom: -2px;
          width: 92px;
          height: 12px;
          border-radius: 50%;
          background: radial-gradient(
            ellipse at center,
            rgba(5, 6, 12, 0.72) 0%,
            rgba(28, 22, 14, 0.28) 46%,
            rgba(14, 16, 61, 0) 74%
          );
          filter: blur(1.5px);
          opacity: 0;
          transform: translateX(-50%) scaleX(0.35);
          transition:
            opacity 0.7s ease 0.75s,
            transform 0.95s cubic-bezier(0.16, 1, 0.3, 1) 0.6s;
        }
        .bfa27-trophy-anchor.is-shown .bfa27-trophy-shadow {
          opacity: 1;
          transform: translateX(-50%) scaleX(1);
        }
        .bfa27-trophy-reflect {
          position: absolute;
          left: 50%;
          top: 100%;
          width: 150px;
          height: 52px;
          overflow: hidden;
          transform: translateX(-50%);
          opacity: 0;
          pointer-events: none;
          -webkit-mask-image: linear-gradient(to bottom, rgba(0, 0, 0, 0.38), transparent 78%);
          mask-image: linear-gradient(to bottom, rgba(0, 0, 0, 0.38), transparent 78%);
          transition: opacity 1.05s ease 0.55s;
        }
        .bfa27-trophy-reflect img {
          position: absolute;
          left: 50%;
          top: 0;
          height: 280px;
          width: auto;
          max-width: none;
          transform: translateX(-50%) scaleY(-1);
          transform-origin: center center;
          filter: saturate(0.75);
        }
        .bfa27-trophy-anchor.is-shown .bfa27-trophy-reflect {
          opacity: 1;
        }
        .bfa27-particle {
          position: absolute;
          left: 50%;
          bottom: 8px;
          z-index: 2;
          width: var(--s);
          height: var(--s);
          margin-left: calc(var(--s) / -2);
          border-radius: 50%;
          background: radial-gradient(circle, #fff8e4 0%, #f3d27a 45%, #c8922e 100%);
          box-shadow: 0 0 8px 1px rgba(224, 176, 72, 0.85);
          opacity: 0;
        }
        .bfa27-trophy-anchor.is-shown .bfa27-particle {
          animation: bfa27-spark var(--dur) ease-out var(--delay) infinite;
        }
        @keyframes bfa27-spark {
          0% {
            transform: translate3d(var(--x), 10px, 0) scale(0.4);
            opacity: 0;
          }
          12% {
            opacity: 0.95;
          }
          100% {
            transform: translate3d(calc(var(--x) * 1.35), calc(var(--rise) * -1px), 0) scale(0.55);
            opacity: 0;
          }
        }
        /* Mobile trophy stands where the gold trunk meets the horizon,
           like desktop */
        @media (max-width: 767px) {
          .bfa27-trophy-anchor {
            display: block !important;
            left: calc(50% + 107px) !important;
            right: auto !important;
            top: 52px !important;
            bottom: auto !important;
            width: 110px !important;
            height: 150px !important;
            transform: translateX(-50%) !important;
          }
          .bfa27-trophy-word {
            display: none !important;
          }
          .bfa27-trophy-reflect {
            width: 90px !important;
            height: 34px !important;
          }
          .bfa27-trophy-reflect img {
            height: 150px !important;
          }
          .bfa27-trophy-baseglow {
            width: 130px !important;
            height: 62px !important;
            bottom: -2px !important;
          }
          .bfa27-trophy {
            height: 150px !important;
          }
          .bfa27-trophy-shadow {
            width: 60px !important;
            height: 9px !important;
          }
          .bfa27-particle {
            bottom: 5px !important;
          }
        }
        @media (min-width: 768px) and (max-width: 900px) {
          .bfa27-trophy-anchor {
            left: 70%;
            bottom: 58%;
            width: 150px;
            height: 210px;
          }
          .bfa27-trophy {
            height: 210px;
          }
          .bfa27-trophy-word {
            font-size: clamp(1.15rem, 2vw, 1.55rem);
            grid-template-columns: auto 72px auto;
            column-gap: 10px;
          }
          .bfa27-trophy-baseglow {
            width: 180px;
            height: 100px;
          }
          .bfa27-trophy-reflect {
            width: 110px;
            height: 40px;
          }
          .bfa27-trophy-reflect img {
            height: 210px;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .bfa27-trophy {
            transform: translateX(-50%) scale(1);
            opacity: 1;
            transition: none;
          }
          .bfa27-trophy-word {
            transform: translate(-50%, -50%);
            opacity: 0.55;
            transition: none;
          }
          .bfa27-trophy-shadow {
            opacity: 1;
            transform: translateX(-50%) scaleX(1);
            transition: none;
          }
          .bfa27-trophy-reflect {
            opacity: 1;
            transition: none;
          }
          .bfa27-trophy-baseglow {
            opacity: 1;
            transform: translateX(-50%) scaleY(1);
            transition: none;
          }
          .bfa27-particle {
            display: none;
          }
        }
      `}</style>
      <div
        className={`bfa27-stage${copyReady ? " is-copy-ready" : ""}`}
        ref={stageRef}
      >
      <DataConfluenceHero
        className="bfa27-hero dark min-h-0 md:min-h-[780px] lg:min-h-[920px]"
        eyebrow="Looking ahead to 2027"
        titleLines={["Why attend", "BFA 2027?"]}
        accentColor="#e0b45a"
        tags={KEY_POINTS}
        tributaries={11}
        flowSpeed={1}
        groundPoints={28}
        depthBlur={11}
        glow={0.72}
        cameraTravel={950}
        showTags
        description={renderAttendPoints()}
      />
      <div className={`bfa27-trophy-anchor${shown ? " is-shown" : ""}`}>
        <p className="bfa27-trophy-word">
          <span>Brit</span>
          <span>Fintech</span>
          <span>Awards</span>
          <span>2027</span>
        </p>
        <span className="bfa27-trophy-baseglow" aria-hidden="true" />
        <div className="bfa27-trophy-clip">
          <img
            className="bfa27-trophy"
            src="/assets/img/bfa-2027-theme/Trophy-2027-new.png"
            alt="Brit FinTech Awards trophy"
          />
        </div>
        <span className="bfa27-trophy-shadow" aria-hidden="true" />
        <div className="bfa27-trophy-reflect" aria-hidden="true">
          <img src="/assets/img/bfa-2027-theme/Trophy-2027-new.png" alt="" />
        </div>
        {PARTICLES.map((particle) => (
          <span
            key={`${particle.x}-${particle.delay}`}
            className="bfa27-particle"
            style={{
              "--x": `${particle.x}px`,
              "--rise": particle.rise,
              "--s": `${particle.size}px`,
              "--dur": `${particle.dur}s`,
              "--delay": `${particle.delay}s`,
            }}
            aria-hidden="true"
          />
        ))}
      </div>
      </div>
      <div className={`bfa27-mobile-points${copyReady ? " is-in" : ""}`}>
        {renderAttendPoints()}
      </div>
    </>
  );
};

export default BFA27Section;

"use client";

import { useRef, useSyncExternalStore } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ThemeGoldenLines from "../../react/Components/ThemeGoldenLines";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(callback) {
  if (typeof window === "undefined") return () => {};
  const list = window.matchMedia(REDUCED_MOTION_QUERY);
  list.addEventListener("change", callback);
  return () => list.removeEventListener("change", callback);
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeToReducedMotion,
    () =>
      typeof window !== "undefined" &&
      window.matchMedia(REDUCED_MOTION_QUERY).matches,
    () => false,
  );
}

const MOBILE_QUERY = "(max-width: 599px)";

function subscribeToMobileTimeline(callback) {
  if (typeof window === "undefined") return () => {};
  const list = window.matchMedia(MOBILE_QUERY);
  list.addEventListener("change", callback);
  return () => list.removeEventListener("change", callback);
}

function useIsMobileTimeline() {
  return useSyncExternalStore(
    subscribeToMobileTimeline,
    () => typeof window !== "undefined" && window.matchMedia(MOBILE_QUERY).matches,
    () => false,
  );
}

const DEFAULT_TOP = [
  {
    id: "2024-foundation",
    year: "2024",
    label: "Foundation",
    content:
      "Establishing a platform to celebrate innovation and excellence in financial services.",
  },
  {
    id: "2026-momentum",
    year: "2026",
    label: "Momentum",
    content:
      "Strengthening industry engagement and bringing together a growing community of financial innovators.",
  },
];

const DEFAULT_BOTTOM = [
  {
    id: "2025-growth",
    year: "2025",
    label: "Growth",
    content:
      "Expanding industry participation, recognition and meaningful connections.",
  },
  {
    id: "2027-next",
    year: "2027",
    label: "The Next Step",
    content:
      "Building on three successful editions with a renewed vision for innovation, collaboration and industry excellence.",
  },
];

function sortJourney(items) {
  return [...items].sort((a, b) => Number(a.year) - Number(b.year));
}

/**
 * Horizontal journey timeline, same structure as the Vault component:
 * sticky stage, sideways track, center spine, stems that draw on scroll.
 */
export default function Timeline({
  title = "Three Editions. One Shared Vision.",
  periodLabel = "Our Journey · 2024 — 2027",
  textColor = "#ffffff",
  mutedTextColor = "rgba(255, 252, 235, 0.72)",
  activeColor = "#e0b45a",
  backgroundColor = "#0e103d",
  imageUrl = "/assets/img/bfa-2027-theme/Trophy-2027-new.png",
  imageAlt = "Brit FinTech Awards trophy",
  imageFit = "contain",
  topItems = DEFAULT_TOP,
  bottomItems = DEFAULT_BOTTOM,
  duration,
  scrollDuration = 1.2,
}) {
  const sectionRef = useRef(null);
  const wholeSliderRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();
  const isMobile = useIsMobileTimeline();
  const normalizedDuration = Math.max(0.2, duration ?? scrollDuration);

  const topJourneyData = topItems;
  const bottomJourneyData = bottomItems;
  const allJourneyItems = sortJourney([...topJourneyData, ...bottomJourneyData]);

  const sectionStyle = { color: textColor, backgroundColor };
  const activeStyle = { backgroundColor: activeColor };
  const mutedTextStyle = { color: mutedTextColor };

  useGSAP(
    () => {
      const section = sectionRef.current;
      const slider = wholeSliderRef.current;
      if (!section || !slider || isMobile) return;

      const overflow = Math.max(0, slider.scrollWidth - window.innerWidth);
      const slidePercent = slider.scrollWidth
        ? -((overflow + 40) / slider.scrollWidth) * 100
        : -65;
      const lineWidth = "98%";
      const line = section.querySelector(".journey-line");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
        defaults: { ease: "none" },
      });

      tl.fromTo(slider, { xPercent: 0 }, { xPercent: slidePercent });

      if (reducedMotion) {
        gsap.set(line, { width: lineWidth });
        return;
      }

      gsap.fromTo(
        line,
        { width: "0%" },
        {
          width: lineWidth,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top 25%",
            end: "bottom bottom",
            scrub: true,
          },
        },
      );
    },
    { dependencies: [reducedMotion, isMobile, allJourneyItems.length], scope: sectionRef },
  );

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section || isMobile) return;

      const items = allJourneyItems;

      const showFinal = () => {
        items.forEach((item) => {
          gsap.set(section.querySelector(`.jl-${item.id}`), { scaleY: 1 });
          gsap.set(section.querySelector(`.jd-${item.id}`), { scale: 1 });
          gsap.set(section.querySelector(`.title-${item.id}`), { y: 0, opacity: 1 });
          gsap.set(section.querySelector(`.description-${item.id}`), { y: 0, opacity: 1 });
        });
      };

      if (reducedMotion) {
        showFinal();
        return undefined;
      }

      items.forEach((item) => {
        const isTop = topJourneyData.some((entry) => entry.id === item.id);
        gsap.set(section.querySelector(`.jl-${item.id}`), {
          scaleY: 0,
          transformOrigin: isTop ? "bottom center" : "top center",
        });
        gsap.set(section.querySelector(`.jd-${item.id}`), { scale: 0 });
        gsap.set(section.querySelector(`.title-${item.id}`), { y: 28, opacity: 0 });
        gsap.set(section.querySelector(`.description-${item.id}`), { y: 28, opacity: 0 });
      });

      const count = Math.max(items.length, 1);
      items.forEach((item, index) => {
        const start = 4 + (index / count) * 62;
        const end = start + 16;
        const lineEl = section.querySelector(`.jl-${item.id}`);
        const dotEl = section.querySelector(`.jd-${item.id}`);
        const titleEl = section.querySelector(`.title-${item.id}`);
        const descEl = section.querySelector(`.description-${item.id}`);

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: `${start}% 30%`,
            end: `${end}% 50%`,
            scrub: true,
          },
        });

        timeline
          .to(lineEl, { scaleY: 1, duration: normalizedDuration * 0.4 })
          .to(dotEl, { scale: 1, duration: normalizedDuration * 0.4 }, "<")
          .fromTo(
            titleEl,
            { y: 28, opacity: 0 },
            { y: 0, opacity: 1, duration: normalizedDuration, ease: "power2.out" },
            "<0.05",
          )
          .fromTo(
            descEl,
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, duration: normalizedDuration, ease: "power2.out" },
            "<",
          );
      });

      const onResize = () => ScrollTrigger.refresh();
      window.addEventListener("resize", onResize);
      ScrollTrigger.refresh();
      return () => window.removeEventListener("resize", onResize);
    },
    {
      dependencies: [normalizedDuration, reducedMotion, isMobile, allJourneyItems.length],
      scope: sectionRef,
    },
  );

  return (
    <section
      ref={sectionRef}
      id="journey"
      className="bfa-journey-timeline relative w-full scroll-mt-28 min-[600px]:h-[175vh]"
      style={sectionStyle}
    >
      <style>{`
        .bfa-royal-2027.bfa-goudy .bfa-journey-timeline h2,
        .bfa-royal-2027 .bfa-journey-timeline h2 {
          font-family: "GoudyOldStyle", "Palatino Linotype", "Book Antiqua", serif !important;
          font-weight: 700 !important;
          font-synthesis: weight !important;
          font-size: 3vw !important;
          line-height: 0.95 !important;
          letter-spacing: 0 !important;
          color: ${textColor} !important;
          margin: 0 !important;
        }
        .bfa-royal-2027.bfa-goudy .bfa-journey-timeline h4,
        .bfa-royal-2027 .bfa-journey-timeline h4 {
          font-family: "GoudyOldStyle", "Palatino Linotype", "Book Antiqua", serif !important;
          font-size: 2.5vw !important;
          line-height: 1 !important;
          font-weight: 700 !important;
          margin: 0 !important;
          color: ${textColor} !important;
        }
        .bfa-royal-2027.bfa-goudy .bfa-journey-timeline p,
        .bfa-royal-2027 .bfa-journey-timeline p {
          font-family: "Manrope", "Segoe UI", sans-serif !important;
          font-size: 1.35vw !important;
          line-height: 1.35 !important;
          font-weight: 500 !important;
          margin: 0 !important;
          letter-spacing: 0 !important;
        }
        .bfa-journey-timeline .journey-year {
          font-family: "GoudyOldStyle", "Palatino Linotype", "Book Antiqua", serif !important;
          font-weight: 700 !important;
          font-synthesis: weight !important;
          background-image: linear-gradient(110deg, #9a6929 0%, #c9953a 18%, #faf5a9 38%, #fffceb 50%, #e0b45a 64%, #c9953a 82%, #9a6929 100%) !important;
          background-size: 220% auto !important;
          -webkit-background-clip: text !important;
          background-clip: text !important;
          -webkit-text-fill-color: transparent !important;
          color: transparent !important;
          animation: bfa-journey-gold-sparkle 3.6s linear infinite;
        }
        .bfa-journey-timeline .journey-label {
          margin-left: 0.55vw;
          font-family: "Manrope", "Segoe UI", sans-serif !important;
          font-size: 0.85vw !important;
          font-weight: 700 !important;
          letter-spacing: 0.14em !important;
          text-transform: uppercase !important;
          background-image: linear-gradient(180deg, #faf5a9 0%, #e0b45a 46%, #9a6929 100%) !important;
          -webkit-background-clip: text !important;
          background-clip: text !important;
          -webkit-text-fill-color: transparent !important;
          color: transparent !important;
        }
        .bfa-journey-timeline .journey-reveal {
          overflow: hidden;
        }
        @keyframes bfa-journey-gold-sparkle {
          0% { background-position: 0% center; }
          100% { background-position: 220% center; }
        }
        @media (max-width: 600px) {
          .bfa-royal-2027.bfa-goudy .bfa-journey-timeline h2,
          .bfa-royal-2027 .bfa-journey-timeline h2 { font-size: 8.5vw !important; }
          .bfa-royal-2027.bfa-goudy .bfa-journey-timeline h4,
          .bfa-royal-2027 .bfa-journey-timeline h4 { font-size: 6.4vw !important; }
          .bfa-royal-2027.bfa-goudy .bfa-journey-timeline p,
          .bfa-royal-2027 .bfa-journey-timeline p { font-size: 4.2vw !important; line-height: 1.35 !important; }
          .bfa-journey-timeline .journey-label { font-size: 3vw !important; margin-left: 2vw; }
          .bfa-royal-2027.bfa-goudy .bfa-journey-timeline .journey-mobile h2,
          .bfa-royal-2027 .bfa-journey-timeline .journey-mobile h2 {
            font-size: 2.35rem !important;
            line-height: 0.95 !important;
            text-align: center !important;
          }
          .bfa-royal-2027.bfa-goudy .bfa-journey-timeline .journey-mobile h4,
          .bfa-royal-2027 .bfa-journey-timeline .journey-mobile h4 {
            font-size: 1.7rem !important;
            line-height: 1.1 !important;
          }
          .bfa-royal-2027.bfa-goudy .bfa-journey-timeline .journey-mobile p,
          .bfa-royal-2027 .bfa-journey-timeline .journey-mobile p {
            font-size: 0.95rem !important;
            line-height: 1.5 !important;
          }
          .bfa-journey-timeline .journey-mobile .journey-period {
            font-size: 0.72rem !important;
            letter-spacing: 0.14em !important;
            text-align: center;
          }
          .bfa-journey-timeline .journey-mobile .journey-label {
            font-size: 0.68rem !important;
            margin-left: 0.4rem;
          }
        }
        .trophy-stage .trophy-shadow {
          position: absolute;
          left: 50%;
          bottom: 0;
          z-index: 1;
          width: 58%;
          height: 34px;
          transform: translateX(-50%);
          border-radius: 50%;
          pointer-events: none;
          background: radial-gradient(
            ellipse at center,
            rgba(0, 0, 0, 0.95) 0%,
            rgba(2, 3, 16, 0.82) 36%,
            rgba(28, 32, 78, 0.4) 64%,
            transparent 78%
          );
          filter: blur(1px);
        }
        .trophy-stage .trophy-main {
          position: relative;
          z-index: 2;
          display: block;
          height: 93% !important;
          width: 100% !important;
          max-width: none !important;
          object-fit: contain;
          object-position: center bottom !important;
        }
        @media (prefers-reduced-motion: reduce) {
          .bfa-journey-timeline .journey-year { animation: none; }
        }
        .bfa-journey-timeline .journey-art {
          position: absolute;
          inset: 0;
          z-index: 0;
          pointer-events: none;
          overflow: hidden;
        }
        .bfa-journey-timeline .journey-lines {
          position: absolute;
          top: 0;
          left: 0;
          display: block;
          width: min(760px, 58vw);
          height: min(340px, 42vh);
          overflow: visible;
          pointer-events: none;
          opacity: 0.58;
          -webkit-mask-image: linear-gradient(90deg, #000 0%, rgba(0, 0, 0, 0.7) 38%, rgba(0, 0, 0, 0.28) 68%, transparent 100%);
          mask-image: linear-gradient(90deg, #000 0%, rgba(0, 0, 0, 0.7) 38%, rgba(0, 0, 0, 0.28) 68%, transparent 100%);
        }
        .bfa-journey-timeline .journey-strip {
          position: absolute;
          top: 0;
          right: -6%;
          display: block;
          width: min(580px, 44vw);
          height: min(340px, 42%);
          overflow: hidden;
          user-select: none;
        }
        .bfa-journey-timeline .journey-strip img {
          position: absolute;
          top: -2%;
          right: -28%;
          display: block;
          width: 108%;
          max-width: none;
          height: auto;
          transform: rotate(180deg);
          transform-origin: center;
        }
        @media (max-width: 1100px) {
          .bfa-journey-timeline .journey-lines {
            width: min(420px, 62vw);
            height: 230px;
          }
          .bfa-journey-timeline .journey-strip {
            width: min(320px, 48vw);
            height: 220px;
          }
        }
        @media (max-width: 600px) {
          .bfa-journey-timeline .journey-art { display: none; }
        }
      `}</style>

      <div className="journey-mobile mx-auto hidden w-full max-w-md flex-col px-6 pb-16 pt-8 max-[600px]:flex">
        <div className="trophy-stage relative mx-auto mb-8 h-[300px] w-[168px]">
          <img
            src={imageUrl}
            alt={imageAlt}
            draggable={false}
            className="trophy-main"
            style={{ objectFit: imageFit === "cover" ? "cover" : "contain" }}
          />
          <div className="trophy-shadow" aria-hidden="true" />
        </div>
        <h2 className="w-full">{title}</h2>
        <p className="journey-period mt-4 uppercase" style={mutedTextStyle}>
          {periodLabel}
        </p>
        <div className="relative mt-10 flex w-full flex-col gap-8">
          <span
            className="absolute bottom-2 left-[5px] top-2 w-px"
            style={activeStyle}
            aria-hidden="true"
          />
          {allJourneyItems.map((item) => (
            <div key={`mobile-${item.id}`} className="relative pl-7">
              <span
                className="absolute left-[5px] top-2 size-2.5 -translate-x-1/2 rounded-full"
                style={activeStyle}
                aria-hidden="true"
              />
              <h4>
                <span className="journey-year">{item.year}</span>
                <span className="journey-label">{item.label}</span>
              </h4>
              <p className="mt-2" style={mutedTextStyle}>
                {item.content}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="sticky top-0 flex h-screen w-screen items-center overflow-hidden pt-[132px] pb-8 max-[600px]:hidden">
        <div className="journey-art" aria-hidden="true">
          <ThemeGoldenLines
            className="journey-lines"
            origin="top"
            cluster="start"
            reduceMotion={reducedMotion}
          />
          <span className="journey-strip">
            <img src="/assets/img/theme2027-asstes/double-golden-strip.svg" alt="" />
          </span>
        </div>
        <div
          ref={wholeSliderRef}
          className="relative z-[1] mr-[2vw] flex h-[min(640px,calc(100vh-180px))] w-max items-center gap-[5vw] px-[5vw] max-[600px]:h-[calc(100vh-140px)] max-[600px]:px-[7vw]"
        >
          <div className="trophy-stage relative h-full w-[22vw] shrink-0 max-[600px]:h-[65vw] max-[600px]:w-[70vw]">
            <img
              src={imageUrl}
              alt={imageAlt}
              draggable={false}
              className="trophy-main"
              style={{ objectFit: imageFit === "cover" ? "cover" : "contain" }}
            />
            <div className="trophy-shadow" aria-hidden="true" />
          </div>

          <div className="relative h-full w-[150vw] shrink-0 max-[600px]:w-[220vw]">
            <div className="absolute left-0 top-1/2 flex h-fit w-full -translate-y-1/2 items-center">
              <div
                className="h-[.8vw] w-[.8vw] rounded-full max-[600px]:h-[2vw] max-[600px]:w-[2vw]"
                style={activeStyle}
              />
              <div className="journey-line h-px w-0 rounded-full" style={activeStyle} />
              <div
                className="h-[.8vw] w-[.8vw] rounded-full max-[600px]:h-[2vw] max-[600px]:w-[2vw]"
                style={activeStyle}
              />
            </div>

            <div className="flex h-1/2 w-full items-start justify-start gap-[.5vw]">
              <div className="flex h-full w-[22%] items-end pb-[1.6vw] max-[600px]:w-[34%] max-[600px]:pb-[4vw]">
                <h2 className="w-full">{title}</h2>
              </div>

              <div className="flex h-full w-full gap-x-[16vw] max-[600px]:gap-x-[40vw]">
                {topJourneyData.map((item) => (
                  <div
                    key={`top-${item.id}`}
                    className="relative h-full w-[32vw] px-[2.5vw] max-[600px]:w-[70vw] max-[600px]:px-[7vw]"
                  >
                    <div className="pointer-events-none absolute inset-0">
                      <div
                        className={`jd-${item.id} absolute left-0 top-[0.2rem] aspect-square size-[1vw] -translate-x-1/2 rounded-full max-[600px]:size-[2.5vw]`}
                        style={activeStyle}
                      />
                      <div
                        className={`jl-${item.id} absolute left-0 top-[1.1rem] bottom-[-1px] w-px origin-bottom`}
                        style={activeStyle}
                      />
                    </div>
                    <div className="relative z-[1] mt-[-0.4vw] space-y-[0.8vw] pl-[0.4vw] max-[600px]:mt-[-2vw]">
                      <h4 className={`title-${item.id}`}>
                        <span className="journey-year">{item.year}</span>
                        <span className="journey-label">{item.label}</span>
                      </h4>
                      <p
                        className={`description-${item.id} w-[92%]`}
                        style={mutedTextStyle}
                      >
                        {item.content}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex h-1/2 w-full items-end justify-start">
              <div className="flex h-full w-[22%] items-start pt-[1.15vw] max-[600px]:w-[34%] max-[600px]:pt-[3vw]">
                <p
                  className="journey-period text-[1.15vw] font-semibold uppercase leading-none tracking-[0.14em] max-[600px]:text-[3.4vw]"
                  style={mutedTextStyle}
                >
                  {periodLabel}
                </p>
              </div>

              <div className="ml-[8vw] flex h-full w-full gap-x-[18vw] max-[600px]:ml-[7vw] max-[600px]:gap-x-[40vw]">
                {bottomJourneyData.map((item) => (
                  <div
                    key={`bottom-${item.id}`}
                    className="relative h-full w-[32vw] px-[2.5vw] max-[600px]:w-[70vw] max-[600px]:px-[7vw]"
                  >
                    <div className="pointer-events-none absolute inset-0">
                      <div
                        className={`jl-${item.id} absolute left-0 top-[-1px] bottom-[1.1rem] w-px origin-top`}
                        style={activeStyle}
                      />
                      <div
                        className={`jd-${item.id} absolute bottom-[0.2rem] left-0 aspect-square size-[1vw] -translate-x-1/2 rounded-full max-[600px]:size-[2.5vw]`}
                        style={activeStyle}
                      />
                    </div>
                    <div className="relative z-[1] flex h-full w-full flex-col justify-end space-y-[0.8vw] pl-[0.4vw]">
                      <h4 className={`title-${item.id}`}>
                        <span className="journey-year">{item.year}</span>
                        <span className="journey-label">{item.label}</span>
                      </h4>
                      <p
                        className={`description-${item.id} w-[92%]`}
                        style={mutedTextStyle}
                      >
                        {item.content}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

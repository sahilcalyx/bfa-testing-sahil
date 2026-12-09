"use client";

import React, { useId } from "react";
import SvgPathShimmer from "./SvgPathShimmer";

const VB_W = 560;
const VB_H = 380;
const PATH_START_X = 228;
const MERGE_X = 368;
const HUB_X = 468;
const HUB_Y = 190;
const HUB_R = 54;

const SOURCES = [
  { id: "meetings", tag: "Connect", label: "1-2-1 meetings", y: 58, phase: 0, duration: 5.5 },
  { id: "networking", tag: "Network", label: "Networking sessions", y: 118, phase: 16, duration: 5.2 },
  { id: "thought", tag: "Lead", label: "Thought-leadership", y: 178, phase: 32, duration: 5.8 },
  { id: "brand", tag: "Brand", label: "Brand-building", y: 238, phase: 48, duration: 5.4 },
  { id: "exhibit", tag: "Exhibit", label: "Exhibit space", y: 298, phase: 64, duration: 5 },
];

/** Curved conduit — sources merge then enter hub (reference-style) */
function flowPath(y) {
  const endX = HUB_X - HUB_R;
  const bend = y < HUB_Y ? 1 : -1;
  return [
    `M ${PATH_START_X} ${y}`,
    `C ${MERGE_X - 40} ${y}, ${MERGE_X} ${HUB_Y + bend * 12}, ${MERGE_X + 24} ${HUB_Y}`,
    `S ${endX - 20} ${HUB_Y}, ${endX} ${HUB_Y}`,
  ].join(" ");
}

function FlowConduit({ d, phase, duration, reduceMotion, glowId }) {
  return (
    <g>
      <path
        d={d}
        stroke={`url(#${glowId})`}
        strokeWidth={22}
        strokeLinecap="round"
        opacity={0.35}
      />
      <path
        d={d}
        stroke="rgba(224, 180, 90, 0.28)"
        strokeWidth={10}
        strokeLinecap="round"
      />
      <path
        d={d}
        stroke="rgba(14, 16, 61, 0.14)"
        strokeWidth={2}
        strokeLinecap="round"
      />
      <path
        d={d}
        stroke="rgba(250, 245, 169, 0.85)"
        strokeWidth={1}
        strokeDasharray="4 7"
        strokeLinecap="round"
      />
      <SvgPathShimmer
        d={d}
        strokeWidth={2.5}
        baseStroke="transparent"
        shimmerStroke="#e0b45a"
        shimmerLength={24}
        duration={duration}
        phase={phase}
        reduceMotion={reduceMotion}
      />
    </g>
  );
}

const BFA27EngagementHub = ({ reduceMotion = false }) => {
  const uid = useId().replace(/:/g, "");
  const glowId = `bfa27-flow-glow-${uid}`;

  return (
    <div className="bfa27-hub relative mx-auto w-full max-w-[620px]">
      <style>{`
        @keyframes bfa27-ring-pulse {
          0%, 100% { transform: scale(1); opacity: 0.45; }
          50% { transform: scale(1.08); opacity: 0.15; }
        }
        .bfa27-hub .hub-ring {
          animation: bfa27-ring-pulse 3.2s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .bfa27-hub .hub-ring { animation: none; opacity: 0.3; }
        }
      `}</style>

      <div className="relative grid min-h-[360px] grid-cols-1 items-center gap-6 md:grid-cols-[168px_1fr] md:gap-2">
        {/* Source cards (left) */}
        <div className="relative z-20 flex flex-col gap-2.5 md:gap-2">
          <p className="mb-0.5 text-[10px] font-bold uppercase tracking-[0.2em] text-bfa-navy/40">
            Opportunities
          </p>
          {SOURCES.map((src) => (
            <div
              key={src.id}
              className="rounded-2xl border border-bfa-navy/[0.06] bg-white px-3 py-2.5 shadow-[0_6px_28px_rgba(14,16,61,0.07)] sm:px-3.5 sm:py-3"
            >
              <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-bfa-goldDeep/80">
                {src.tag}
              </p>
              <p className="mt-0.5 text-[11px] font-semibold leading-snug text-bfa-navy sm:text-xs">
                {src.label}
              </p>
            </div>
          ))}
        </div>

        {/* Flow field + hub */}
        <div className="relative h-[200px] w-full md:h-[380px]">
          <div
            className="pointer-events-none absolute left-[58%] top-1/2 z-0 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(224,180,90,0.12)_0%,rgba(14,16,61,0.03)_45%,transparent_72%)]"
            aria-hidden="true"
          />

          <svg
            viewBox={`0 0 ${VB_W} ${VB_H}`}
            className="absolute inset-0 z-[1] hidden h-full w-full overflow-visible md:block"
            fill="none"
            preserveAspectRatio="xMidYMid meet"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id={glowId} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(14, 16, 61, 0.05)" />
                <stop offset="55%" stopColor="rgba(224, 180, 90, 0.35)" />
                <stop offset="100%" stopColor="rgba(14, 16, 61, 0.12)" />
              </linearGradient>
            </defs>

            {SOURCES.map((src) => (
              <FlowConduit
                key={src.id}
                d={flowPath(src.y)}
                phase={src.phase}
                duration={src.duration}
                reduceMotion={reduceMotion}
                glowId={glowId}
              />
            ))}
          </svg>

          {/* Hub — circular logo + gold rings */}
          <div className="absolute inset-0 z-10 flex items-center justify-center md:inset-auto md:right-[6%] md:top-1/2 md:-translate-y-1/2">
            <div className="relative flex h-[108px] w-[108px] items-center justify-center sm:h-[120px] sm:w-[120px]">
              <span
                className="hub-ring absolute inset-[-18%] rounded-full border border-bfa-goldMid/25"
                style={{ animationDelay: "0s" }}
                aria-hidden="true"
              />
              <span
                className="hub-ring absolute inset-[-32%] rounded-full border border-bfa-goldMid/15"
                style={{ animationDelay: "0.6s" }}
                aria-hidden="true"
              />
              <span
                className="hub-ring absolute inset-[-46%] rounded-full border border-bfa-goldMid/10"
                style={{ animationDelay: "1.2s" }}
                aria-hidden="true"
              />

              <div className="relative flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-bfa-navy via-bfa-navy to-bfa-navyDeep shadow-[0_16px_48px_rgba(14,16,61,0.22)] ring-2 ring-bfa-goldMid/60">
                <img
                  src="/assets/img/logo-white.svg"
                  alt="Brit FinTech Awards"
                  className="h-[58%] w-[58%] object-contain"
                  width={96}
                  height={96}
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BFA27EngagementHub;
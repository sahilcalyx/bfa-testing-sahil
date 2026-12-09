"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

/**
 * Framer University SVG Path Shimmer (path-shimmer.learnframer.site)
 * — pathLength="100"
 * — stroke-dasharray="30 100" (30% shimmer segment)
 * — linear stroke-dashoffset loop over 130 units
 */
export const FRAMER_PATH_LENGTH = 100;
export const FRAMER_SHIMMER_LENGTH = 30;
export const FRAMER_SHIMMER_LOOP = -(FRAMER_SHIMMER_LENGTH + FRAMER_PATH_LENGTH);

export function roundedRectPath(x, y, w, h, rx) {
  const r = Math.min(rx, w / 2, h / 2);
  return [
    `M ${x + r} ${y}`,
    `H ${x + w - r}`,
    `A ${r} ${r} 0 0 1 ${x + w} ${y + r}`,
    `V ${y + h - r}`,
    `A ${r} ${r} 0 0 1 ${x + w - r} ${y + h}`,
    `H ${x + r}`,
    `A ${r} ${r} 0 0 1 ${x} ${y + h - r}`,
    `V ${y + r}`,
    `A ${r} ${r} 0 0 1 ${x + r} ${y}`,
    "Z",
  ].join(" ");
}

export function SvgPathShimmer({
  d,
  strokeWidth = 2,
  baseStroke = "rgba(14, 16, 61, 0.22)",
  shimmerStroke = "#e0b45a",
  shimmerLength = FRAMER_SHIMMER_LENGTH,
  duration = 5,
  phase = 0,
  reverse = false,
  reduceMotion = false,
}) {
  const shimmerRef = useRef(null);
  const loopTotal = shimmerLength + FRAMER_PATH_LENGTH;
  const loopDelta = reverse ? loopTotal : -loopTotal;

  useGSAP(
    () => {
      const el = shimmerRef.current;
      if (!el) return undefined;

      el.setAttribute(
        "stroke-dasharray",
        `${shimmerLength} ${FRAMER_PATH_LENGTH}`
      );

      if (reduceMotion) {
        gsap.set(el, { strokeDashoffset: phase });
        return undefined;
      }

      const tween = gsap.fromTo(
        el,
        { strokeDashoffset: phase },
        {
          strokeDashoffset: phase + loopDelta,
          duration,
          ease: "none",
          repeat: -1,
        }
      );

      return () => tween.kill();
    },
    { dependencies: [reduceMotion, phase, duration, d, reverse, shimmerLength] }
  );

  return (
    <g>
      <path
        d={d}
        fill="none"
        stroke={baseStroke}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        ref={shimmerRef}
        data-shimmer=""
        d={d}
        pathLength={FRAMER_PATH_LENGTH}
        fill="none"
        stroke={shimmerStroke}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

export default SvgPathShimmer;
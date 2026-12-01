"use client";

import React, { useId, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const BAR_W = 4.72;
const STEP = 29.72;
const MAX_H = 499;

// Heights taken from public/assets/img/theme2027-asstes/theme-golden-lines.svg
const START_CLUSTER = [
  268, 293, 320, 350, 382, 418, 457, 499, 457, 499, 457, 418, 382, 350, 320, 293, 268,
  200, 219, 239, 261, 285, 312, 341, 373, 341, 373, 341, 312, 285, 261, 239, 219, 200,
];
const END_CLUSTER = [
  200, 219, 239, 261, 285, 312, 341, 373, 341, 373, 341, 312, 285, 261, 239, 219, 200,
];

function clusterBars(cluster) {
  const heights = cluster === "end" ? END_CLUSTER : START_CLUSTER;
  return heights.map((height, i) => ({
    x: i * STEP,
    height,
  }));
}

/**
 * Gold pinstripes from the 2027 theme artwork.
 * Hidden until the section enters view, then they grow down once and stay still.
 */
export default function ThemeGoldenLines({
  origin = "top",
  cluster = "start",
  reduceMotion = false,
  className = "",
}) {
  const rootRef = useRef(null);
  const uid = useId().replace(/:/g, "");
  const fillId = `bfa-gold-line-${uid}`;
  const bars = clusterBars(cluster);
  const width = (bars.length - 1) * STEP + BAR_W;
  const fromTop = origin === "top";
  const transformOrigin = fromTop ? "top center" : "bottom center";

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return undefined;
      const nodes = root.querySelectorAll(".bar");
      if (!nodes.length) return undefined;

      nodes.forEach((node) => {
        node.style.transformBox = "fill-box";
        node.style.transformOrigin = transformOrigin;
      });
      if (reduceMotion) {
        gsap.set(nodes, { scaleY: 1, transformOrigin });
        return undefined;
      }

      gsap.set(nodes, { scaleY: 0, transformOrigin });
      const intro = gsap.to(nodes, {
        scaleY: 1,
        duration: 1.35,
        ease: "power3.out",
        stagger: { each: 0.035, from: fromTop ? "start" : "end" },
        scrollTrigger: {
          trigger: root.closest("section, footer, .bfa-footer-2027") || root,
          start: "top 78%",
          once: true,
        },
      });

      return () => {
        intro.scrollTrigger?.kill();
        intro.kill();
      };
    },
    { scope: rootRef, dependencies: [reduceMotion, origin, cluster] }
  );

  return (
    <svg
      ref={rootRef}
      className={className}
      viewBox={`0 0 ${width} ${MAX_H}`}
      preserveAspectRatio={fromTop ? "xMinYMin meet" : "xMaxYMax meet"}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={fillId}
          x1="0"
          y1={fromTop ? "0" : "1"}
          x2="0"
          y2={fromTop ? "1" : "0"}
          gradientUnits="objectBoundingBox"
        >
          <stop offset="0.08" stopColor="#12123d" />
          <stop offset="0.22" stopColor="#9a6a29" />
          <stop offset="0.49" stopColor="#faf5a9" />
          <stop offset="0.64" stopColor="#c7ac66" />
          <stop offset="0.74" stopColor="#9a6a29" />
          <stop offset="0.88" stopColor="#e9dd93" />
          <stop offset="1" stopColor="#faf5a9" />
        </linearGradient>
      </defs>
      {bars.map((bar, i) => {
        const fade = 0.7 * (1 - Math.pow(i / Math.max(bars.length - 1, 1), 0.9));
        return (
          <rect
            key={bar.x}
            className="bar"
            x={bar.x}
            y={fromTop ? 0 : MAX_H - bar.height}
            width={BAR_W}
            height={bar.height}
            fill={`url(#${fillId})`}
            opacity={Math.max(0.08, fade)}
            style={{ transformBox: "fill-box" }}
          />
        );
      })}
    </svg>
  );
}

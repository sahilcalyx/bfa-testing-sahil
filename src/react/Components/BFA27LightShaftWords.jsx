"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const WORDS = [
  "1-2-1 meetings",
  "exhibit space",
  "networking sessions",
  "lead generation",
  "brand-building",
  "thought-leadership",
];

/**
 * Right-side BFA 2027 visual: clear Manrope phrases with soft light shafts
 * and a smooth crossfade between words.
 */
const BFA27LightShaftWords = () => {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduceMotion) return undefined;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % WORDS.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, [reduceMotion]);

  const word = WORDS[index];

  return (
    <div className="bfa27-light-shaft relative flex aspect-square w-full max-w-[520px] items-center justify-center overflow-hidden bg-white">
      <style>{`
        .bfa27-section .bfa27-light-shaft,
        .bfa27-section .bfa27-light-shaft * {
          font-family: "Manrope", "Segoe UI", system-ui, sans-serif !important;
        }
        .bfa27-light-shaft .shaft-lines {
          background-image: repeating-linear-gradient(
            90deg,
            rgba(14, 16, 61, 0.045) 0,
            rgba(14, 16, 61, 0.045) 1.5px,
            transparent 1.5px,
            transparent 7px
          );
        }
        .bfa27-light-shaft .shaft-glow {
          background: radial-gradient(
            ellipse 70% 45% at 50% 50%,
            rgba(224, 180, 90, 0.18) 0%,
            transparent 70%
          );
        }
      `}</style>

      {/* Soft light-shaft atmosphere — never covers the word */}
      <div className="shaft-lines pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="shaft-glow pointer-events-none absolute inset-0" aria-hidden="true" />

      <AnimatePresence mode="wait">
        <motion.p
          key={word}
          className="relative z-10 m-0 max-w-[92%] px-4 text-center text-[clamp(1.65rem,4.2vw,2.75rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-bfa-navy"
          initial={
            reduceMotion ? false : { opacity: 0, y: 16, filter: "blur(6px)" }
          }
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={
            reduceMotion
              ? undefined
              : { opacity: 0, y: -12, filter: "blur(6px)" }
          }
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          {word}
        </motion.p>
      </AnimatePresence>

      <div className="absolute bottom-5 left-0 right-0 z-10 flex items-center justify-center gap-2">
        {WORDS.map((w, i) => (
          <button
            key={w}
            type="button"
            aria-label={w}
            onClick={() => setIndex(i)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === index
                ? "w-6 bg-bfa-goldMid"
                : "w-1.5 bg-bfa-navy/20 hover:bg-bfa-navy/35"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default BFA27LightShaftWords;

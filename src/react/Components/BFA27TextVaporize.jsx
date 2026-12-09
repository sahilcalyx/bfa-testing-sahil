"use client";

import React from "react";
import TextVaporize from "./TextVaporize";

const WORDS = [
  "1-2-1 meetings",
  "exhibit space",
  "networking sessions",
  "lead generation",
  "brand-building",
  "thought-leadership",
];

/**
 * Right-side BFA 2027 visual: Originkit-style text vaporize
 * cycling opportunity phrases on a white / Manrope panel.
 */
const BFA27TextVaporize = () => {
  return (
    <div className="bfa27-vaporize relative aspect-square w-full max-w-[520px] overflow-hidden bg-white">
      <style>{`
        .bfa27-section .bfa27-vaporize,
        .bfa27-section .bfa27-vaporize * {
          font-family: "Manrope", "Segoe UI", system-ui, sans-serif !important;
        }
      `}</style>

      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_50%_at_50%_50%,rgba(224,180,90,0.12)_0%,transparent_70%)]"
        aria-hidden="true"
      />

      <TextVaporize
        texts={WORDS}
        color="#0e103d"
        background="#ffffff"
        fontFamily='"Manrope", "Segoe UI", sans-serif'
        fontWeight={600}
        fontSize={52}
        spread={32}
        density={14}
        holdMs={2400}
        vaporizeMs={850}
        formMs={900}
        className="absolute inset-0"
      />
    </div>
  );
};

export default BFA27TextVaporize;

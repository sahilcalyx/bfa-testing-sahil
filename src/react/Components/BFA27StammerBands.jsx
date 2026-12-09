"use client";

import React from "react";
import StammerTypeBands from "./StammerTypeBands";

/** Right-side visual for BFA 2027 — stammer bands with section content */
const LINES = [
  "BFA 2027",
  "1-2-1 meetings",
  "Networking sessions",
  "Thought-leadership",
  "Brand-building",
  "Exhibit space",
];

const BFA27StammerBands = () => {
  return (
    <div className="relative aspect-square w-full max-w-[520px] overflow-hidden bg-white">
      <StammerTypeBands
        lines={LINES}
        background="#ffffff"
        textColor="#0e103d"
        rows={7}
        zoom={72}
        slice={6}
        breakup={42}
        pointerStrength={70}
        speed={14}
        edgeFade="light"
        fontWeight={500}
        tileSize={88}
        fontFamily='"Manrope", "Segoe UI", sans-serif'
        className="absolute inset-0"
      />
    </div>
  );
};

export default BFA27StammerBands;

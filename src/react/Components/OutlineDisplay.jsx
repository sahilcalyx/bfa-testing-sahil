"use client";

import React, { useId, useLayoutEffect, useRef, useState } from "react";

const FONT = '"GoudyOldStyle", "Palatino Linotype", "Book Antiqua", serif';

// User units at font-size 200. Two equal hairlines share the glyph centreline;
// the black stroke punches a transparent gap so the interior stays clear.
const EM = 200;
const OUTER = 7.6;
const GAP = 4.4;
const INNER = 1.45;
const PAD = 14;

const glyphStyle = {
  fontFamily: FONT,
  fontSize: EM,
  fontWeight: 400,
  letterSpacing: "-0.04em",
};

/**
 * Goudy Old Style drawn as concentric gold hairlines (empty fill).
 * Same treatment as the 2027 watermark behind the home interest band.
 *
 * Size it with font-size — Tailwind `text-*` or an inline style.
 *
 *   <OutlineDisplay>2027</OutlineDisplay>
 *   <OutlineDisplay text="BFA" className="text-7xl" color="#9a6929" />
 */
export default function OutlineDisplay({
  text,
  children,
  className = "",
  color = "#e0b45a",
  strength = 0.8,
  lines = 2,
  decorative = true,
  style,
  ...rest
}) {
  const label = String(text ?? (typeof children === "string" ? children : "2027"));
  const maskId = `outline-display-${useId().replace(/:/g, "")}`;
  const measureRef = useRef(null);
  const [box, setBox] = useState(null);

  useLayoutEffect(() => {
    const node = measureRef.current;
    if (!node) return undefined;
    let alive = true;

    const measure = () => {
      if (!alive) return;
      let b;
      try {
        b = node.getBBox();
      } catch {
        return;
      }
      if (!b.width || !b.height) return;
      const next = {
        x: b.x - PAD,
        y: b.y - PAD,
        w: b.width + PAD * 2,
        h: b.height + PAD * 2,
      };
      setBox((prev) => {
        if (
          prev &&
          Math.abs(prev.w - next.w) < 0.5 &&
          Math.abs(prev.h - next.h) < 0.5 &&
          Math.abs(prev.x - next.x) < 0.5 &&
          Math.abs(prev.y - next.y) < 0.5
        ) {
          return prev;
        }
        return next;
      });
    };

    measure();
    const fonts = document.fonts;
    if (fonts?.ready) fonts.ready.then(measure).catch(() => {});
    fonts?.addEventListener?.("loadingdone", measure);
    return () => {
      alive = false;
      fonts?.removeEventListener?.("loadingdone", measure);
    };
  }, [label, lines]);

  const glyph = (stroke, strokeWidth) => (
    <text
      x="0"
      y="186"
      fill="none"
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
      strokeLinecap="round"
      style={glyphStyle}
    >
      {label}
    </text>
  );

  const viewBox = box ? `${box.x} ${box.y} ${box.w} ${box.h}` : "0 0 760 230";
  // Map the SVG em square onto 1 CSS em, so text-* sizes this like real type.
  const heightEm = box ? box.h / EM : 1.15;
  const widthEm = box ? box.w / EM : 2.5;

  return (
    <span
      className={`inline-block select-none leading-none ${className}`}
      style={{ fontFamily: FONT, ...style }}
      aria-hidden={decorative ? true : undefined}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : label}
      {...rest}
    >
      <svg
        viewBox={viewBox}
        width={`${widthEm}em`}
        height={`${heightEm}em`}
        focusable="false"
        aria-hidden="true"
        style={{ display: "block", overflow: "visible" }}
      >
        <defs>
          <text ref={measureRef} x="0" y="186" fill="none" stroke="none" style={glyphStyle}>
            {label}
          </text>
          {lines > 1 && (
            <mask id={maskId} maskUnits="userSpaceOnUse">
              <rect x="-2000" y="-2000" width="8000" height="8000" fill="black" />
              {glyph("#fff", OUTER)}
              {glyph("#000", GAP)}
              {glyph("#fff", INNER)}
            </mask>
          )}
        </defs>

        {lines > 1 ? (
          <rect
            x={box ? box.x : -40}
            y={box ? box.y : -40}
            width={box ? box.w : 840}
            height={box ? box.h : 310}
            fill={color}
            opacity={strength}
            mask={`url(#${maskId})`}
          />
        ) : (
          <text
            x="0"
            y="186"
            fill="none"
            stroke={color}
            strokeOpacity={strength}
            strokeWidth="1.6"
            strokeLinejoin="round"
            strokeLinecap="round"
            style={glyphStyle}
          >
            {label}
          </text>
        )}
      </svg>
    </span>
  );
}

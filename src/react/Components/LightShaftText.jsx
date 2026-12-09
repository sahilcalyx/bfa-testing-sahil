"use client";

import React, { useEffect, useRef } from "react";

/**
 * Light Shaft Text — wordmark from a comb of vertical glowing strokes.
 * Inspired by Originkit light-shaft-text (CLI needs Originkit login).
 */
function hash(n) {
  const x = Math.sin(n * 127.1) * 43758.5453;
  return x - Math.floor(x);
}

function rasterGlyph(text, font, color) {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  const size = 220;
  ctx.font = font;
  const metrics = ctx.measureText(text);
  const padX = 28;
  const padY = 40;
  canvas.width = Math.max(64, Math.ceil(metrics.width + padX * 2));
  canvas.height = Math.ceil(size * 1.35);
  ctx.font = font;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = color;
  ctx.fillText(text, canvas.width / 2, canvas.height / 2);
  return {
    canvas,
    data: ctx.getImageData(0, 0, canvas.width, canvas.height).data,
    w: canvas.width,
    h: canvas.height,
  };
}

function columnRange(glyph, col) {
  const { data, w, h } = glyph;
  let top = -1;
  let bottom = -1;
  for (let y = 0; y < h; y += 1) {
    if (data[(y * w + col) * 4 + 3] > 28) {
      if (top < 0) top = y;
      bottom = y;
    }
  }
  return { top, bottom };
}

export default function LightShaftText({
  text = "BFA 2027",
  background = "#ffffff",
  textColor = "#0e103d",
  shaftColor = "rgba(224,180,90,0.35)",
  fontFamily = '"Manrope", "Segoe UI", sans-serif',
  fontWeight = 600,
  pitch = 5,
  thickness = 2.2,
  flicker = 0.45,
  speed = 0.55,
  className = "",
}) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return undefined;

    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const font = `${fontWeight} 220px ${fontFamily}`;
    const glyph = rasterGlyph(String(text), font, textColor);

    let raf = 0;
    let alive = true;
    const start = performance.now();

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
    };

    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();

    const draw = (now) => {
      if (!alive) return;
      const w = canvas.width;
      const h = canvas.height;
      const t = reduce ? 0 : ((now - start) / 1000) * speed;

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.fillStyle = background;
      ctx.fillRect(0, 0, w, h);

      const scale = Math.min((w * 0.92) / glyph.w, (h * 0.7) / glyph.h);
      const drawW = glyph.w * scale;
      const drawH = glyph.h * scale;
      const ox = (w - drawW) / 2;
      const oy = (h - drawH) / 2;
      const step = Math.max(2, Math.round(pitch * (w / 520)));

      for (let x = 0; x < w; x += step) {
        const gx = Math.floor(((x - ox) / drawW) * glyph.w);
        if (gx < 0 || gx >= glyph.w) {
          // faint ambient shaft outside glyph
          const amb = 0.04 + hash(x * 0.17 + t) * 0.05 * flicker;
          ctx.strokeStyle = shaftColor.replace(/[\d.]+\)$/, `${amb})`);
          if (!shaftColor.includes("rgba")) ctx.globalAlpha = amb;
          ctx.lineWidth = thickness;
          ctx.beginPath();
          ctx.moveTo(x + thickness / 2, 0);
          ctx.lineTo(x + thickness / 2, h);
          ctx.stroke();
          ctx.globalAlpha = 1;
          continue;
        }

        const { top, bottom } = columnRange(glyph, gx);
        const n = hash(x * 0.31 + Math.floor(t * 64) * 0.07);
        const glow = 0.55 + n * flicker;

        // soft full-height shaft
        ctx.globalAlpha = 0.06 + n * 0.08;
        ctx.strokeStyle = shaftColor;
        ctx.lineWidth = thickness;
        ctx.beginPath();
        ctx.moveTo(x + thickness / 2, 0);
        ctx.lineTo(x + thickness / 2, h);
        ctx.stroke();

        if (top < 0) {
          ctx.globalAlpha = 1;
          continue;
        }

        const y0 = oy + top * scale;
        const y1 = oy + bottom * scale;
        const overshoot = 18 + hash(x * 0.9) * 40;

        // bright glyph segment
        ctx.globalAlpha = Math.min(1, glow);
        ctx.strokeStyle = textColor;
        ctx.lineWidth = thickness + 0.4;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(x + thickness / 2, y0);
        ctx.lineTo(x + thickness / 2, y1);
        ctx.stroke();

        // fading overshoot streaks
        ctx.globalAlpha = 0.12 + n * 0.2;
        ctx.strokeStyle = shaftColor;
        ctx.lineWidth = thickness * 0.85;
        ctx.beginPath();
        ctx.moveTo(x + thickness / 2, Math.max(0, y0 - overshoot));
        ctx.lineTo(x + thickness / 2, y0);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(x + thickness / 2, y1);
        ctx.lineTo(x + thickness / 2, Math.min(h, y1 + overshoot * 0.7));
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      if (!reduce) raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [
    text,
    background,
    textColor,
    shaftColor,
    fontFamily,
    fontWeight,
    pitch,
    thickness,
    flicker,
    speed,
  ]);

  return (
    <div ref={wrapRef} className={`relative h-full w-full overflow-hidden ${className}`}>
      <canvas ref={canvasRef} className="block h-full w-full" aria-hidden="true" />
    </div>
  );
}

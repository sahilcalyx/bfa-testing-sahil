"use client";

import React, { useEffect, useRef } from "react";

/**
 * Text Vaporize — dissolves into particles, then reassembles as the next phrase.
 * Inspired by Originkit text-vaporize (CLI requires Originkit login).
 */
function sampleText(text, font, color, density) {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  const size = 72;
  ctx.font = font;
  const metrics = ctx.measureText(text);
  const pad = 24;
  canvas.width = Math.max(64, Math.ceil(metrics.width + pad * 2));
  canvas.height = Math.ceil(size * 1.5);
  ctx.font = font;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = color;
  ctx.fillText(text, canvas.width / 2, canvas.height / 2);

  const { data, width, height } = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const step = Math.max(2, Math.round(4 - density / 8));
  const points = [];
  for (let y = 0; y < height; y += step) {
    for (let x = 0; x < width; x += step) {
      if (data[(y * width + x) * 4 + 3] > 40) {
        points.push({
          x: x - width / 2,
          y: y - height / 2,
          order: x / width,
        });
      }
    }
  }
  return { points, width, height };
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export default function TextVaporize({
  texts = ["Hello"],
  color = "#0e103d",
  background = "#ffffff",
  fontFamily = '"Manrope", "Segoe UI", sans-serif',
  fontWeight = 600,
  fontSize = 56,
  spread = 28,
  density = 12,
  holdMs = 2200,
  vaporizeMs = 900,
  formMs = 900,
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
    const font = `${fontWeight} ${fontSize}px ${fontFamily}`;
    const samples = texts.map((t) => sampleText(String(t), font, color, density));

    let index = 0;
    let raf = 0;
    let alive = true;
    let phase = "hold"; // hold | vaporize | form
    let phaseStart = performance.now();
    let particles = [];

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
    };

    const buildParticles = (fromSample, toSample) => {
      const max = Math.max(fromSample.points.length, toSample.points.length);
      const list = [];
      for (let i = 0; i < max; i += 1) {
        const a = fromSample.points[i % fromSample.points.length];
        const b = toSample.points[i % toSample.points.length];
        const angle = Math.random() * Math.PI * 2;
        const dist = (0.35 + Math.random() * 0.65) * spread;
        list.push({
          sx: a.x,
          sy: a.y,
          mx: a.x + Math.cos(angle) * dist,
          my: a.y + Math.sin(angle) * dist - spread * 0.35,
          ex: b.x,
          ey: b.y,
          delay: a.order * 0.35,
          size: 1.4 + Math.random() * 1.4,
        });
      }
      return list;
    };

    const drawSolid = (sample, cx, cy, scale, alpha = 1) => {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      for (const p of sample.points) {
        ctx.fillRect(cx + p.x * scale - 1, cy + p.y * scale - 1, 2.2, 2.2);
      }
      ctx.restore();
    };

    // For hold phase, draw crisp text instead of dots so it's easy to read
    const drawCrisp = (text, cx, cy, alpha = 1) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.font = `${fontWeight} ${fontSize * dpr}px ${fontFamily}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(text, cx, cy);
      ctx.restore();
    };

    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();

    if (reduce) {
      const paint = () => {
        const w = canvas.width;
        const h = canvas.height;
        ctx.fillStyle = background;
        ctx.fillRect(0, 0, w, h);
        drawCrisp(texts[0], w / 2, h / 2, 1);
      };
      paint();
      return () => ro.disconnect();
    }

    const tick = (now) => {
      if (!alive) return;
      const w = canvas.width;
      const h = canvas.height;
      const cx = w / 2;
      const cy = h / 2;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const scale = dpr;

      ctx.fillStyle = background;
      ctx.fillRect(0, 0, w, h);

      const elapsed = now - phaseStart;

      if (phase === "hold") {
        drawCrisp(texts[index], cx, cy, 1);
        if (elapsed >= holdMs) {
          const next = (index + 1) % texts.length;
          particles = buildParticles(samples[index], samples[next]);
          phase = "vaporize";
          phaseStart = now;
        }
      } else if (phase === "vaporize") {
        const t = Math.min(1, elapsed / vaporizeMs);
        const e = easeInOutCubic(t);
        for (const p of particles) {
          const local = Math.min(1, Math.max(0, (e - p.delay * 0.4) / (1 - p.delay * 0.4)));
          const x = p.sx + (p.mx - p.sx) * local;
          const y = p.sy + (p.my - p.sy) * local;
          const alpha = 1 - local * 0.85;
          ctx.globalAlpha = Math.max(0, alpha);
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(cx + x * scale, cy + y * scale, p.size * dpr * 0.55, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        if (t >= 1) {
          index = (index + 1) % texts.length;
          phase = "form";
          phaseStart = now;
        }
      } else if (phase === "form") {
        const t = Math.min(1, elapsed / formMs);
        const e = easeInOutCubic(t);
        for (const p of particles) {
          const local = Math.min(1, Math.max(0, (e - p.delay * 0.35) / (1 - p.delay * 0.35)));
          const x = p.mx + (p.ex - p.mx) * local;
          const y = p.my + (p.ey - p.my) * local;
          const alpha = 0.2 + local * 0.8;
          ctx.globalAlpha = alpha;
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(cx + x * scale, cy + y * scale, p.size * dpr * 0.55, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        // Fade crisp text in near the end so the settled word is fully readable
        if (e > 0.55) {
          drawCrisp(texts[index], cx, cy, (e - 0.55) / 0.45);
        }
        if (t >= 1) {
          phase = "hold";
          phaseStart = now;
        }
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [
    texts,
    color,
    background,
    fontFamily,
    fontWeight,
    fontSize,
    spread,
    density,
    holdMs,
    vaporizeMs,
    formMs,
  ]);

  return (
    <div ref={wrapRef} className={`relative h-full w-full overflow-hidden ${className}`}>
      <canvas ref={canvasRef} className="block h-full w-full" aria-hidden="true" />
      {/* Accessible live text for screen readers */}
      <span className="sr-only">{texts.join(", ")}</span>
    </div>
  );
}

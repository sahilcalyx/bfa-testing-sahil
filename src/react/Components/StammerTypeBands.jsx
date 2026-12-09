"use client";

import React, { useEffect, useRef } from "react";

/**
 * Stammer Type Bands — stacked heavy type sliced into vertical strips.
 * Clean zones stay readable; noise zones stretch echoes, hatch slabs, or flip strips edge-on.
 * Inspired by Originkit stammer-type-bands (CLI requires Originkit login, so this is a local implementation).
 */
function hash(n) {
  const x = Math.sin(n * 127.1) * 43758.5453;
  return x - Math.floor(x);
}

function noise2(x, y) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const sx = fx * fx * (3 - 2 * fx);
  const sy = fy * fy * (3 - 2 * fy);
  const a = hash(ix + iy * 57);
  const b = hash(ix + 1 + iy * 57);
  const c = hash(ix + (iy + 1) * 57);
  const d = hash(ix + 1 + (iy + 1) * 57);
  return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
}

function fbm(x, y) {
  return (
    noise2(x, y) * 0.55 +
    noise2(x * 2.1, y * 2.1) * 0.3 +
    noise2(x * 4.3, y * 4.3) * 0.15
  );
}

function buildTile(phrase, color, fontFamily, fontWeight = 500, tileSize = 96) {
  const tile = document.createElement("canvas");
  const ctx = tile.getContext("2d");
  const size = tileSize;
  const font = `${fontWeight} ${size}px ${fontFamily}`;
  ctx.font = font;
  const text = phrase.toUpperCase();
  const metrics = ctx.measureText(text);
  const pad = Math.round(size * 0.22);
  tile.width = Math.ceil(metrics.width + pad * 2);
  tile.height = Math.ceil(size * 1.25);
  ctx.font = font;
  ctx.textBaseline = "middle";
  ctx.textAlign = "left";
  ctx.fillStyle = color;
  // No heavy stroke — keeps Manrope medium/regular looking light
  ctx.fillText(text, pad, tile.height / 2);
  return tile;
}

export default function StammerTypeBands({
  lines = ["BFA 2027"],
  background = "#090a11",
  textColor = "#e0b45a",
  rows = 6,
  zoom = 88,
  slice = 8,
  breakup = 55,
  pointerStrength = 80,
  speed = 18,
  fontFamily = '"Manrope", "Segoe UI", sans-serif',
  fontWeight = 500,
  tileSize = 96,
  edgeFade = "dark",
  className = "",
}) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: -9999, y: -9999, down: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return undefined;

    const ctx = canvas.getContext("2d", { alpha: false });
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const phrases = (lines.length ? lines : ["BFA 2027"]).map((l) => String(l));
    const tiles = phrases.map((p) =>
      buildTile(p, textColor, fontFamily, fontWeight, tileSize)
    );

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
      const t = reduce ? 0 : ((now - start) / 1000) * (speed / 22);
      const scale = Math.max(0.45, zoom / 100);
      const rowCount = Math.max(3, rows);
      const rowH = (h / rowCount) * scale;
      const strip = Math.max(2, Math.round(slice * (w / 520)));
      const breakAmt = Math.min(1, Math.max(0, breakup / 100));
      const ptr = pointerRef.current;
      const reach = 90 * (w / 520);

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.fillStyle = background;
      ctx.fillRect(0, 0, w, h);

      const totalH = rowH * rowCount;
      const originY = (h - totalH) / 2;

      for (let r = 0; r < rowCount; r += 1) {
        const tile = tiles[r % tiles.length];
        const y = originY + r * rowH;
        const drift = t * (40 + r * 6);
        const tileW = tile.width;
        const tileH = tile.height;

        for (let x = 0; x < w; x += strip) {
          const nx = (x + drift) / 140;
          const ny = r * 0.37 + t * 0.22;
          let n = fbm(nx, ny);

          if (pointerStrength > 0 && ptr.x > -1000) {
            const dx = x - ptr.x * (w / wrap.clientWidth);
            const dy = y + rowH / 2 - ptr.y * (h / wrap.clientHeight);
            const dist = Math.hypot(dx, dy);
            const pull = Math.max(0, 1 - dist / reach) * (pointerStrength / 100);
            n += pull * (ptr.down ? 0.85 : 0.42);
          }

          const clean = 0.42 + (1 - breakAmt) * 0.35;
          const echo = clean + 0.22 * breakAmt;
          const srcBase = ((x + drift * 1.4) % tileW + tileW) % tileW;
          const destW = Math.min(strip, w - x);

          ctx.save();
          ctx.beginPath();
          ctx.rect(x, y, destW, rowH);
          ctx.clip();

          if (n < clean) {
            ctx.drawImage(tile, srcBase, 0, destW, tileH, x, y, destW, rowH);
          } else if (n < echo) {
            const stretch = 18 + (n - clean) * 90;
            ctx.globalAlpha = 0.92;
            ctx.drawImage(
              tile,
              srcBase,
              0,
              Math.min(tileW, destW + stretch),
              tileH,
              x - stretch * 0.35,
              y,
              destW + stretch * 0.35,
              rowH
            );
          } else {
            const angle = (n - echo) * Math.PI * 1.6;
            const squash = Math.max(0.06, Math.abs(Math.cos(angle)));
            const flip = Math.sin(angle) < 0 ? -1 : 1;
            ctx.translate(x + destW / 2, y + rowH / 2);
            ctx.scale(squash * flip, 1);
            ctx.globalAlpha = 0.55 + squash * 0.45;
            ctx.drawImage(
              tile,
              srcBase,
              0,
              destW,
              tileH,
              -destW / 2,
              -rowH / 2,
              destW,
              rowH
            );
          }
          ctx.restore();
        }
      }

      if (edgeFade !== "none") {
        const vg = ctx.createRadialGradient(w / 2, h / 2, h * 0.25, w / 2, h / 2, h * 0.78);
        vg.addColorStop(0, "rgba(255,255,255,0)");
        vg.addColorStop(
          1,
          edgeFade === "light" ? "rgba(255,255,255,0.55)" : "rgba(9,10,17,0.45)"
        );
        ctx.fillStyle = vg;
        ctx.fillRect(0, 0, w, h);
      }

      if (!reduce) raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);

    const onMove = (e) => {
      const rect = wrap.getBoundingClientRect();
      pointerRef.current.x = e.clientX - rect.left;
      pointerRef.current.y = e.clientY - rect.top;
    };
    const onLeave = () => {
      pointerRef.current.x = -9999;
      pointerRef.current.y = -9999;
      pointerRef.current.down = false;
    };
    const onDown = () => {
      pointerRef.current.down = true;
    };
    const onUp = () => {
      pointerRef.current.down = false;
    };

    wrap.addEventListener("pointermove", onMove);
    wrap.addEventListener("pointerleave", onLeave);
    wrap.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      wrap.removeEventListener("pointermove", onMove);
      wrap.removeEventListener("pointerleave", onLeave);
      wrap.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, [
    lines,
    background,
    textColor,
    rows,
    zoom,
    slice,
    breakup,
    pointerStrength,
    speed,
    fontFamily,
    fontWeight,
    tileSize,
    edgeFade,
  ]);

  return (
    <div
      ref={wrapRef}
      className={`relative h-full w-full overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}

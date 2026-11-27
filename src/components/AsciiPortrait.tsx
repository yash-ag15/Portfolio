"use client";

import { useEffect, useRef } from "react";

const RAMP = " .,:;i1tfLCG08@";
const CELL = 6; // px per character

/**
 * Your photo, drawn as code characters. Moving the cursor (or a finger) over it
 * opens a round lens that shows the real photo underneath.
 */
export function AsciiPortrait({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const img = new Image();
    let loaded = false;
    let failed = false;
    let size = 0;
    let cols = 0;
    let lum = new Float32Array(0);
    let ink = "#000";
    let paper = "#fff";
    let dark = false;
    let raf = 0;
    let decode = reduced ? 1 : 0; // 0 → 1 while characters "resolve" on load
    const lens = { x: 0, y: 0, tx: 0, ty: 0, r: 0, tr: 0 };

    const readColors = () => {
      const s = getComputedStyle(document.documentElement);
      ink = s.getPropertyValue("--ink").trim() || "#000";
      paper = s.getPropertyValue("--paper").trim() || "#fff";
      dark = document.documentElement.dataset.theme === "dark";
    };

    // Sample the photo into one brightness value per character cell (cover-fit, centred).
    const sample = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      size = canvas.getBoundingClientRect().width;
      canvas.width = Math.round(size * dpr);
      canvas.height = Math.round(size * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.floor(size / CELL);
      if (!loaded || cols < 1) return;
      const off = document.createElement("canvas");
      off.width = cols;
      off.height = cols;
      const o = off.getContext("2d", { willReadFrequently: true });
      if (!o) return;
      const s = Math.min(img.naturalWidth, img.naturalHeight);
      o.drawImage(img, (img.naturalWidth - s) / 2, (img.naturalHeight - s) / 2, s, s, 0, 0, cols, cols);
      const data = o.getImageData(0, 0, cols, cols).data;
      lum = new Float32Array(cols * cols);
      let min = 1;
      let max = 0;
      for (let i = 0; i < cols * cols; i++) {
        const v = (0.2126 * data[i * 4] + 0.7152 * data[i * 4 + 1] + 0.0722 * data[i * 4 + 2]) / 255;
        lum[i] = v;
        min = Math.min(min, v);
        max = Math.max(max, v);
      }
      // Stretch contrast so every photo uses the full character ramp.
      const range = Math.max(0.001, max - min);
      for (let i = 0; i < lum.length; i++) lum[i] = (lum[i] - min) / range;
    };

    const draw = () => {
      ctx.fillStyle = paper;
      ctx.fillRect(0, 0, size, size);

      if (failed) {
        ctx.fillStyle = ink;
        ctx.font = `12px ui-monospace, Menlo, Consolas, monospace`;
        ctx.textAlign = "center";
        ctx.fillText("Add your photo:", size / 2, size / 2 - 8);
        ctx.fillText("public/me.jpg", size / 2, size / 2 + 10);
        return;
      }
      if (!loaded) return;

      ctx.fillStyle = ink;
      ctx.font = `600 ${CELL + 1.5}px ui-monospace, "SF Mono", Menlo, Consolas, monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const last = RAMP.length - 1;
      for (let r = 0; r < cols; r++) {
        for (let c = 0; c < cols; c++) {
          const v = lum[r * cols + c];
          // Light theme: dark pixels get dense glyphs. Dark theme: the reverse.
          let idx = Math.round((dark ? v : 1 - v) * last);
          if (decode < 1) {
            // Scan line sweeps down; cells below it show random glyphs.
            const front = decode * (cols + 8) - r;
            if (front < 0) continue;
            if (front < 8) idx = Math.floor(Math.random() * last) + 1;
          }
          if (idx > 0) ctx.fillText(RAMP[idx], c * CELL + CELL / 2, r * CELL + CELL / 2 + 0.5);
        }
      }

      if (lens.r > 0.5) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(lens.x, lens.y, lens.r, 0, Math.PI * 2);
        ctx.clip();
        ctx.filter = "grayscale(1) contrast(1.08)";
        const s = Math.min(img.naturalWidth, img.naturalHeight);
        ctx.drawImage(img, (img.naturalWidth - s) / 2, (img.naturalHeight - s) / 2, s, s, 0, 0, size, size);
        ctx.restore();
        ctx.beginPath();
        ctx.arc(lens.x, lens.y, lens.r, 0, Math.PI * 2);
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
    };

    const tick = () => {
      const k = reduced ? 1 : 0.2;
      lens.x += (lens.tx - lens.x) * k;
      lens.y += (lens.ty - lens.y) * k;
      lens.r += (lens.tr - lens.r) * k;
      if (decode < 1) decode = Math.min(1, decode + 0.022);
      draw();
      const settled =
        decode >= 1 &&
        Math.abs(lens.tx - lens.x) < 0.3 &&
        Math.abs(lens.ty - lens.y) < 0.3 &&
        Math.abs(lens.tr - lens.r) < 0.3;
      raf = settled ? 0 : requestAnimationFrame(tick);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (lens.r < 1) {
        lens.x = x;
        lens.y = y;
      }
      lens.tx = x;
      lens.ty = y;
      lens.tr = size * 0.24;
      kick();
    };
    const onLeave = () => {
      lens.tr = 0;
      kick();
    };

    img.onload = () => {
      loaded = true;
      sample();
      kick();
    };
    img.onerror = () => {
      failed = true;
      draw();
    };
    img.src = src;

    readColors();
    sample();
    const ro = new ResizeObserver(() => {
      sample();
      draw();
    });
    ro.observe(canvas);
    const mo = new MutationObserver(() => {
      readColors();
      draw();
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerdown", onMove);
    canvas.addEventListener("pointerleave", onLeave);
    canvas.addEventListener("pointercancel", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      mo.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerdown", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      canvas.removeEventListener("pointercancel", onLeave);
    };
  }, [src]);

  return <canvas ref={ref} className="portrait" role="img" aria-label={alt} data-cursor-hide="" />;
}

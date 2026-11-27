

"use client";

import { useEffect, useRef } from "react";

type Axes = { wdth: number; wght: number };

const START: Axes = { wdth: 50, wght: 100 };
const DEFAULT_BASE: Axes = { wdth: 82, wght: 420 };
const DEFAULT_PEAK: Axes = { wdth: 150, wght: 900 };

/**
 * Display text whose letters stretch (wdth) and thicken (wght) as the cursor
 * gets close — like type made of rubber. Letters settle in from hairlines
 * when they first scroll into view.
 */
export function RubberText({
  lines,
  as: Tag = "h1",
  className,
  id,
  base = DEFAULT_BASE,
  peak = DEFAULT_PEAK,
  radius = 160,
}: {
  lines: string[];
  as?: "h1" | "h2" | "p";
  className?: string;
  id?: string;
  base?: Axes;
  peak?: Axes;
  /** How far (px) from the cursor letters start to react. */
  radius?: number;
}) {
  const rootRef = useRef<HTMLElement>(null);
  const { wdth: bw, wght: bg } = base;
  const { wdth: pw, wght: pg } = peak;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const base = { wdth: bw, wght: bg };
    const peak = { wdth: pw, wght: pg };
    const letters = Array.from(root.querySelectorAll<HTMLSpanElement>("[data-l]"));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const apply = (el: HTMLSpanElement, s: Axes) => {
      el.style.fontVariationSettings = `"wdth" ${s.wdth.toFixed(1)}, "wght" ${s.wght.toFixed(0)}`;
    };

    if (reduced) {
      letters.forEach((el) => apply(el, base));
      return;
    }

    const state = letters.map(() => ({ ...START }));
    letters.forEach((el, i) => apply(el, state[i]));

    let pointer: { x: number; y: number } | null = null;
    let raf = 0;
    let running = false;
    let t0 = 0;
    let started = false;
    let inView = false;

    const tick = (now: number) => {
      let moving = false;

      letters.forEach((el, i) => {
        const s = state[i];
        if (now - t0 < i * 45) {
          moving = true;
          return;
        }
        let target = base;
        if (pointer) {
          const r = el.getBoundingClientRect();
          const d = Math.hypot(pointer.x - (r.left + r.width / 2), pointer.y - (r.top + r.height / 2));
          const t = Math.max(0, 1 - d / radius);
          const e = t * t * (3 - 2 * t);
          target = { wdth: base.wdth + (peak.wdth - base.wdth) * e, wght: base.wght + (peak.wght - base.wght) * e };
        }
        const dw = target.wdth - s.wdth;
        const dg = target.wght - s.wght;
        if (Math.abs(dw) > 0.1 || Math.abs(dg) > 0.5) moving = true;
        s.wdth += dw * 0.12;
        s.wght += dg * 0.12;
        apply(el, s);
      });

      if (moving) raf = requestAnimationFrame(tick);
      else running = false;
    };

    const kick = () => {
      if (!started || running) return;
      running = true;
      raf = requestAnimationFrame(tick);
    };

    // Start the settle animation once the text is visible.
    const maybeStart = () => {
      if (started || !inView) return;
      started = true;
      t0 = performance.now();
      kick();
    };

    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      maybeStart();
    });
    io.observe(root);

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointer = { x: e.clientX, y: e.clientY };
      if (inView) kick();
    };
    const onLeave = () => {
      pointer = null;
      kick();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", kick, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", kick);
    };
  }, [bw, bg, pw, pg, radius]);

  return (
    <Tag
      ref={rootRef as React.RefObject<HTMLHeadingElement & HTMLParagraphElement>}
      id={id}
      className={`rubber ${className ?? ""}`}
      aria-label={lines.join(" ")}
    >
      {lines.map((line, li) => (
        <span key={li} className="rubber-line" aria-hidden="true">
          {Array.from(line).map((ch, i) => (
            <span key={i} data-l="">
              {ch === " " ? " " : ch}
            </span>
          ))}
        </span>
      ))}
    </Tag>
  );
}

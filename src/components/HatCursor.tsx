"use client";

import { useEffect } from "react";

const FRAMES = 12; // public/cursors/hat/0..11.svg, 30° apart
const PX_PER_FRAME = 28; // scroll distance per frame: one full spin ≈ 340px
const SETTLE_MS = 140; // idle time before the hat rights itself
const STEP_MS = 35; // speed of the settle-back animation

/**
 * The straw-hat cursor itself is pure CSS (so it never lags). While the page
 * scrolls, this swaps in rotated frames so the hat tumbles as if caught in the
 * wind, spinning with the scroll direction, then rolls back upright once
 * scrolling stops. Mouse only; off for reduced motion.
 */
export function HatCursor() {
  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const root = document.documentElement;
    // Warm the cache so the first spin doesn't flash a blank cursor.
    for (let i = 1; i < FRAMES; i++) new Image().src = `/cursors/hat/${i}.svg`;

    let frame = 0;
    let idle: number | undefined;
    let settle: number | undefined;

    const show = (f: number) => {
      frame = ((f % FRAMES) + FRAMES) % FRAMES;
      if (frame === 0) delete root.dataset.hat;
      else root.dataset.hat = String(frame);
    };

    const rollBack = () => {
      // Take the shorter way round to upright.
      const dir = frame <= FRAMES / 2 ? -1 : 1;
      settle = window.setInterval(() => {
        if (frame === 0) return window.clearInterval(settle);
        show(frame + dir);
      }, STEP_MS);
    };

    const onScroll = () => {
      window.clearInterval(settle);
      window.clearTimeout(idle);
      show(Math.round(window.scrollY / PX_PER_FRAME));
      idle = window.setTimeout(rollBack, SETTLE_MS);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(idle);
      window.clearInterval(settle);
      delete root.dataset.hat;
    };
  }, []);

  return null;
}

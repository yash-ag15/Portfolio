"use client";

import { useEffect } from "react";

/**
 * Fades sections in as they scroll into view. Only elements that start below
 * the fold are hidden, so nothing visible on load ever flickers.
 */
export function ScrollReveal({ selector = "[data-reveal]" }: { selector?: string }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>(selector)).filter(
      (el) => el.getBoundingClientRect().top > window.innerHeight * 0.9,
    );
    els.forEach((el) => (el.dataset.in = "false"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          (e.target as HTMLElement).dataset.in = "true";
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [selector]);

  return null;
}

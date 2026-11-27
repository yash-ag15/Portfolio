"use client";

import { useEffect, useRef } from "react";

/**
 * A circle that inverts whatever is beneath it (mix-blend-mode: difference).
 * Grows over links and buttons; shows a word over anything with data-cursor="…";
 * hides over anything with data-cursor-hide (e.g. the portrait, whose lens is the cursor).
 * Only on devices with a real mouse.
 */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const root = document.documentElement;
    root.classList.add("has-cursor");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ease = reduced ? 1 : 0.22;

    let x = -100;
    let y = -100;
    let cx = x;
    let cy = y;
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      if (el.dataset.visible !== "true") {
        cx = x;
        cy = y;
        el.dataset.visible = "true";
      }
      const target = e.target instanceof Element ? e.target : null;
      const labelled = target?.closest<HTMLElement>("[data-cursor]");
      const interactive = target?.closest("a, button, [role='button'], label, summary");
      const text = target?.closest("input, textarea");
      const hide = target?.closest("[data-cursor-hide]");
      const label = labelled?.dataset.cursor ?? "";
      el.dataset.mode = hide ? "hidden" : text ? "text" : label ? "label" : interactive ? "link" : "default";
      if (labelRef.current && labelRef.current.textContent !== label) labelRef.current.textContent = label;
    };
    const onLeave = () => (el.dataset.visible = "false");
    const onDown = () => (el.dataset.down = "true");
    const onUp = () => (el.dataset.down = "false");

    const loop = () => {
      cx += (x - cx) * ease;
      cy += (y - cy) * ease;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    root.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      root.classList.remove("has-cursor");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      root.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={ref} className="cursor" aria-hidden="true">
      <div className="cursor-dot">
        <span ref={labelRef} className="cursor-label" />
      </div>
    </div>
  );
}

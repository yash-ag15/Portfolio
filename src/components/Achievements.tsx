"use client";

import { useEffect, useRef } from "react";
import type { Achievement } from "@/data/site";

const ICONS: Record<Achievement["icon"], React.ReactNode> = {
  file: <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Zm0 0v5h5M9 13h6M9 17h4" />,
  trophy: (
    <path d="M8 4h8v5a4 4 0 0 1-8 0V4Zm0 1.5H4.5V7A3 3 0 0 0 8 10m8-4.5h3.5V7a3 3 0 0 1-3.5 3M12 13v3.5m-4 3.5h8m-6.5 0 .8-3.5h3.4l.8 3.5" />
  ),
  cap: <path d="M2.5 9 12 4.5 21.5 9 12 13.5 2.5 9Zm4 2.2V16c0 1.6 2.5 3 5.5 3s5.5-1.4 5.5-3v-4.8M21.5 9v5.5" />,
  chart: <path d="M4 20V10m6 10V4m6 16v-7m4 7H3" />,
};

const format = (n: number, decimals = 0) =>
  n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

/** Stat cards whose numbers count up the first time they scroll into view. */
export function Achievements({ items }: { items: Achievement[] }) {
  const ref = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const nums = Array.from(root.querySelectorAll<HTMLElement>("[data-value]"));
    let raf = 0;

    const run = () => {
      const start = performance.now();
      const DURATION = 1400;
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / DURATION);
        const e = 1 - Math.pow(1 - t, 4);
        nums.forEach((el) => {
          const v = Number(el.dataset.value) * e;
          el.textContent = format(v, Number(el.dataset.decimals));
        });
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        nums.forEach((el) => (el.textContent = format(0, Number(el.dataset.decimals))));
        run();
      },
      { threshold: 0.4 },
    );
    io.observe(root);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <ul ref={ref} className="stats">
      {items.map((a) => (
        <li key={a.label + a.detail} className="stat">
          <span className="stat-icon" aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {ICONS[a.icon]}
            </svg>
          </span>
          <p className="stat-value">
            {a.prefix}
            <span data-value={a.value} data-decimals={a.decimals ?? 0}>
              {format(a.value, a.decimals)}
            </span>
            {a.suffix && <span className="stat-suffix">{a.suffix}</span>}
          </p>
          <p className="stat-label">{a.label}</p>
          <p className="stat-detail">{a.detail}</p>
        </li>
      ))}
    </ul>
  );
}

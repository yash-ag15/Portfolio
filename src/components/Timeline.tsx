"use client";

import { useEffect, useRef } from "react";
import type { Job } from "@/data/site";

/** Experience list with a rail that fills as you scroll through it. */
export function Timeline({ jobs }: { jobs: Job[] }) {
  const ref = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const items = Array.from(el.querySelectorAll<HTMLLIElement>(".job"));
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const mid = window.innerHeight * 0.6;
      const p = Math.max(0, Math.min(1, (mid - r.top) / r.height));
      el.style.setProperty("--progress", p.toFixed(4));
      items.forEach((item) => {
        item.dataset.reached = String(item.getBoundingClientRect().top < mid);
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <ol ref={ref} className="timeline">
      {jobs.map((job) => (
        <li key={job.dates + job.role} className="job">
          <span className="job-node" aria-hidden="true" />
          <p className="job-dates">{job.dates}</p>
          <div>
            <h3 className="job-title">
              {job.role} <span className="job-company">at {job.company}</span>
            </h3>
            <ul className="job-points">
              {job.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  );
}

"use client";

import { useEffect, useRef } from "react";
import type { Job } from "@/data/site";
import { initials } from "@/lib/initials";
import { SkillIcon } from "./SkillIcon";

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
          <div className="job-card">
            <div className="job-head">
              {job.logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img className="org-logo" src={job.logo} alt={`${job.company} logo`} />
              ) : (
                <span className="org-badge" aria-hidden="true">
                  {initials(job.company)}
                </span>
              )}
              <div className="job-id">
                <h3 className="job-title">{job.role}</h3>
                <p className="job-company">
                  {job.company}
                  {job.location && <span className="job-location">{job.location}</span>}
                </p>
              </div>
              <p className="job-dates">
                {job.kind && <span className="job-kind">{job.kind}</span>}
                {job.dates}
              </p>
            </div>
            <ul className="job-points">
              {job.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
            {job.stack && job.stack.length > 0 && (
              <ul className="tags job-stack" aria-label="Tech used">
                {job.stack.map((s) => (
                  <li key={s}>
                    <SkillIcon name={s} size={13} />
                    {s}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}

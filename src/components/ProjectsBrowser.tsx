"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Project } from "@/data/site";
import { projectHref } from "@/lib/projects";
import { ProjectLinks } from "./ProjectLinks";
import { SkillIcon } from "./SkillIcon";
import { StackList } from "./StackList";

/** The /projects list: a "filter by tech" row, then projects in a zig-zag. */
export function ProjectsBrowser({ projects }: { projects: Project[] }) {
  const [tech, setTech] = useState<string | null>(null);

  // Tech used by more projects comes first.
  const techs = useMemo(() => {
    const count = new Map<string, number>();
    projects.forEach((p) => p.stack.forEach((s) => count.set(s, (count.get(s) ?? 0) + 1)));
    return [...count.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([s]) => s);
  }, [projects]);

  const shown = projects.filter((p) => !tech || p.stack.includes(tech));

  return (
    <>
      <div className="filter" role="group" aria-label="Filter projects by technology">
        <button type="button" className="filter-chip" aria-pressed={tech === null} onClick={() => setTech(null)}>
          All
          <span className="filter-count">{projects.length}</span>
        </button>
        {techs.map((s) => (
          <button
            key={s}
            type="button"
            className="filter-chip"
            aria-pressed={tech === s}
            onClick={() => setTech(tech === s ? null : s)}
          >
            <SkillIcon name={s} size={13} />
            {s}
          </button>
        ))}
      </div>
      <p className="filter-status" aria-live="polite">
        {tech ? `${shown.length} of ${projects.length} projects use ${tech}` : `${projects.length} projects`}
      </p>

      <ol className="showcase">
        {shown.map((p, i) => (
          <ShowcaseRow key={p.name} project={p} featured={projects.indexOf(p) === 0} side={i % 2 === 0 ? "left" : "right"} />
        ))}
      </ol>
    </>
  );
}

/**
 * One project: its screenshot on one side (whole, never cropped), with a plain
 * outline and a dot pattern layered behind it; the details on the other side,
 * styled like the featured project on the home page.
 */
function ShowcaseRow({ project: p, featured, side }: { project: Project; featured: boolean; side: "left" | "right" }) {
  const href = projectHref(p);

  return (
    <li className="showcase-row" data-side={side} data-reveal="">
      <div className="showcase-media">
        <span className="showcase-outline" aria-hidden="true" />
        <span className="showcase-dots" aria-hidden="true" />
        <Link className="showcase-frame" href={href} tabIndex={-1} aria-hidden="true">
          {p.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={p.image} alt="" loading="lazy" />
          ) : (
            <span className="showcase-blank">
              <span className="showcase-blank-name">{p.name}</span>
              <span className="showcase-blank-note">{p.summary}</span>
            </span>
          )}
        </Link>
      </div>

      <div className="showcase-body">
        <div className="card-head">
          <h2 className="featured-name">
            <Link href={href}>{p.name}</Link>
          </h2>
          {featured && <span className="card-badge">Featured</span>}
          {p.year && <span className="card-year">{p.year}</span>}
        </div>
        <p className="card-summary">{p.summary}</p>
        <p className="project-description showcase-description">{p.description}</p>
        <StackList items={p.stack} />
        <ProjectLinks project={p} />
      </div>
    </li>
  );
}

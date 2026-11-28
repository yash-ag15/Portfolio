"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Project } from "@/data/site";
import { projectHref } from "@/lib/projects";
import { ProjectArt } from "./ProjectArt";
import { ProjectLinks } from "./ProjectLinks";
import { SkillIcon } from "./SkillIcon";
import { StackList } from "./StackList";

/** The /projects list with a "filter by tech" row on top. */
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

      <ol className="project-list">
        {shown.map((p) => {
          const href = projectHref(p);
          const featured = projects.indexOf(p) === 0;
          return (
            <li key={p.name} className="project-item" data-has-image={!!p.image}>
              {p.image && (
                <Link className="project-thumb" href={href} tabIndex={-1} aria-hidden="true">
                  <ProjectArt project={p} />
                </Link>
              )}
              <div className="project-item-body">
                <div className="card-head">
                  <h2>
                    <Link href={href}>{p.name}</Link>
                  </h2>
                  {featured && <span className="card-badge">Featured</span>}
                  {p.year && <span className="card-year">{p.year}</span>}
                </div>
                <p className="card-summary">{p.summary}</p>
                <StackList items={p.stack} />
                <ProjectLinks project={p} />
              </div>
            </li>
          );
        })}
      </ol>
    </>
  );
}

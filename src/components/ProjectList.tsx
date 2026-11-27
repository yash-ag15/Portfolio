"use client";

import Link from "next/link";
import { useState } from "react";
import type { Project } from "@/data/site";
import { ProjectArt } from "./ProjectArt";
import { ProjectDetails } from "./ProjectDetails";

/**
 * Home-page project list: the first `featured` projects (the first starts
 * open), then a link to the full /projects page.
 */
export function ProjectList({ projects, featured = 1 }: { projects: Project[]; featured?: number }) {
  const [open, setOpen] = useState<number | null>(0);
  const shown = projects.slice(0, featured);
  const more = projects.length - shown.length;

  return (
    <div>
      <ul className="projects">
        {shown.map((p, i) => {
          const isOpen = open === i;
          const panelId = `project-${i}`;
          return (
            <li key={p.name} className="project" data-open={isOpen}>
              <h3 className="project-heading">
                <button
                  className="project-row"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  <span className="project-name">{p.name}</span>
                  <span className="project-summary">{p.summary}</span>
                  <span className="project-year">{p.year}</span>
                  <span className="project-icon" aria-hidden="true" />
                </button>
              </h3>
              <div id={panelId} className="project-panel" role="region" aria-label={p.name} inert={!isOpen}>
                <div className="project-panel-inner">
                  <div className="project-body">
                    {p.live ? (
                      <a className="project-art" href={p.live} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true">
                        <ProjectArt project={p} />
                      </a>
                    ) : (
                      <div className="project-art">
                        <ProjectArt project={p} />
                      </div>
                    )}
                    <ProjectDetails project={p} />
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      {more > 0 && (
        <Link href="/projects" className="see-more">
          <span>See more projects</span>
          <span className="see-more-count">{more}</span>
          <svg className="see-more-arrow" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
            <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </Link>
      )}
    </div>
  );
}

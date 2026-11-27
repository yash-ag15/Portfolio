"use client";

import { useEffect, useRef, useState } from "react";
import type { Project } from "@/data/site";
import { Cover } from "./Cover";
import { Magnetic } from "./Magnetic";

function Art({ project }: { project: Project }) {
  if (project.image) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img className="cover" src={project.image} alt={`Screenshot of ${project.name}`} />;
  }
  return <Cover pattern={project.pattern} label={project.name} />;
}

export function ProjectList({ projects }: { projects: Project[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  // Floating preview that trails the cursor and tilts with its speed.
  useEffect(() => {
    const el = previewRef.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let x = 0;
    let y = 0;
    let cx = 0;
    let cy = 0;
    let raf = 0;
    let first = true;
    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (first) {
        cx = x;
        cy = y;
        first = false;
      }
    };
    const loop = () => {
      const k = reduced ? 1 : 0.14;
      const vx = (x - cx) * k;
      cx += vx;
      cy += (y - cy) * k;
      const tilt = reduced ? 0 : Math.max(-14, Math.min(14, vx * 0.6));
      el.style.transform = `translate3d(${cx + 24}px, ${cy - 70}px, 0) rotate(${tilt}deg)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  const showPreview = hovered !== null && hovered !== open;

  return (
    <>
      <ul className="projects" onPointerLeave={() => setHovered(null)}>
        {projects.map((p, i) => {
          const isOpen = open === i;
          const panelId = `project-${i}`;
          return (
            <li key={p.name} className="project" data-open={isOpen}>
              <h3 className="project-heading">
                <button
                  className="project-row"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  data-cursor={isOpen ? "Close" : "Open"}
                  onClick={() => setOpen(isOpen ? null : i)}
                  onPointerEnter={() => setHovered(i)}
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
                    <div className="project-art">
                      <Art project={p} />
                    </div>
                    <div className="project-text">
                      <p className="project-description">{p.description}</p>
                      <dl className="project-meta">
                        <div>
                          <dt>Role</dt>
                          <dd>{p.role}</dd>
                        </div>
                        <div>
                          <dt>Built with</dt>
                          <dd>
                            <ul className="tags">
                              {p.stack.map((s) => (
                                <li key={s}>{s}</li>
                              ))}
                            </ul>
                          </dd>
                        </div>
                      </dl>
                      <div className="actions">
                        {p.live && (
                          <Magnetic>
                            <a className="button button-solid" href={p.live} target="_blank" rel="noreferrer">
                              Visit live site
                            </a>
                          </Magnetic>
                        )}
                        {p.source && (
                          <Magnetic>
                            <a className="button" href={p.source} target="_blank" rel="noreferrer">
                              View source code
                            </a>
                          </Magnetic>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <div ref={previewRef} className="project-preview" data-show={showPreview} aria-hidden="true">
        <div className="project-preview-stack">
          {projects.map((p, i) => (
            <div key={p.name} className="project-preview-item" data-active={hovered === i}>
              <Art project={p} />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

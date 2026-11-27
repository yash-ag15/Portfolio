import Link from "next/link";
import type { Project } from "@/data/site";
import { ProjectArt } from "./ProjectArt";
import { ProjectDetails } from "./ProjectDetails";

/** Home-page project section: one featured project card, then a link to /projects. */
export function FeaturedProject({ projects }: { projects: Project[] }) {
  const [p, ...rest] = projects;
  if (!p) return null;

  return (
    <div className="featured">
      <article className="featured-card">
        {p.live ? (
          <a className="featured-media" href={p.live} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true">
            <ProjectArt project={p} />
          </a>
        ) : (
          <div className="featured-media">
            <ProjectArt project={p} />
          </div>
        )}
        <div className="featured-body">
          <div className="card-head">
            <h3 className="featured-name">{p.name}</h3>
            <span className="card-badge">Featured</span>
            {p.year && <span className="card-year">{p.year}</span>}
          </div>
          <p className="card-summary">{p.summary}</p>
          <ProjectDetails project={p} />
        </div>
      </article>

      {rest.length > 0 && (
        <Link href="/projects" className="see-more">
          <span>See more projects</span>
          <span className="see-more-count">{rest.length}</span>
          <span className="see-more-names">{rest.map((r) => r.name).join(", ")}</span>
          <svg className="see-more-arrow" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
            <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </Link>
      )}
    </div>
  );
}

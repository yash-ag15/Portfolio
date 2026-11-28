import type { Project } from "@/data/site";
import { ProjectArt } from "./ProjectArt";
import { ProjectDetails } from "./ProjectDetails";

/** Home-page project section: the featured (first) project. */
export function FeaturedProject({ projects }: { projects: Project[] }) {
  const [p] = projects;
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
    </div>
  );
}

import Link from "next/link";
import type { Project } from "@/data/site";
import { projectHref } from "@/lib/projects";
import { ProjectArt } from "./ProjectArt";
import { ProjectLinks } from "./ProjectLinks";
import { StackList } from "./StackList";
import { Tilt } from "./Tilt";

/** Home-page project section: the featured (first) project. Clicking it opens its detail page. */
export function FeaturedProject({ projects }: { projects: Project[] }) {
  const [p] = projects;
  if (!p) return null;
  const href = projectHref(p);

  return (
    <article className="featured">
      {p.image && (
        <Tilt>
          <Link className="featured-media" href={href} tabIndex={-1} aria-hidden="true">
            <ProjectArt project={p} />
          </Link>
        </Tilt>
      )}
      <div className="featured-body">
        <div className="card-head">
          <h3 className="featured-name">
            <Link href={href}>{p.name}</Link>
          </h3>
          <span className="card-badge">Featured</span>
          {p.year && <span className="card-year">{p.year}</span>}
        </div>
        <p className="card-summary">{p.summary}</p>
        <p className="project-description">{p.description}</p>
        <StackList items={p.stack} />
        <ProjectLinks project={p} />
      </div>
    </article>
  );
}

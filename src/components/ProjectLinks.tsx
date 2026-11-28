import Link from "next/link";
import type { Project } from "@/data/site";
import { projectHref } from "@/lib/projects";
import { ArrowUpRight } from "./Icons";

/** "Read more" (to the detail page) plus the live site and source code links. */
export function ProjectLinks({ project: p, readMore = true }: { project: Project; readMore?: boolean }) {
  return (
    <div className="project-links">
      {readMore && (
        <Link className="text-link" href={projectHref(p)}>
          Read more
          <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true">
            <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </Link>
      )}
      {p.live && (
        <a className="text-link is-quiet" href={p.live} target="_blank" rel="noreferrer">
          Visit site
          <ArrowUpRight size={13} />
        </a>
      )}
      {p.source && (
        <a className="text-link is-quiet" href={p.source} target="_blank" rel="noreferrer">
          Source code
          <ArrowUpRight size={13} />
        </a>
      )}
      {p.links?.map((l) => (
        <a key={l.href} className="text-link is-quiet" href={l.href} target="_blank" rel="noreferrer">
          {l.label}
          <ArrowUpRight size={13} />
        </a>
      ))}
    </div>
  );
}

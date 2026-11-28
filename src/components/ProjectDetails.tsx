import type { Project } from "@/data/site";
import { ArrowUpRight } from "./Icons";
import { SkillIcon } from "./SkillIcon";

/** Description, role, features, tech and links for one project. */
export function ProjectDetails({ project: p }: { project: Project }) {
  return (
    <div className="project-text">
      <p className="project-description">{p.description}</p>
      <dl className="project-meta">
        <div>
          <dt>Role</dt>
          <dd>{p.role}</dd>
        </div>
        {p.features && p.features.length > 0 && (
          <div>
            <dt>Features</dt>
            <dd>
              <ul className="tags">
                {p.features.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </dd>
          </div>
        )}
        {p.stack.length > 0 && (
          <div>
            <dt>Built with</dt>
            <dd>
              <ul className="tags">
                {p.stack.map((s) => (
                  <li key={s}>
                    <SkillIcon name={s} size={13} />
                    {s}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        )}
      </dl>
      {(p.live || p.source) && (
        <div className="project-links">
          {p.live && (
            <a className="text-link" href={p.live} target="_blank" rel="noreferrer">
              Visit site
              <ArrowUpRight size={13} />
            </a>
          )}
          {p.source && (
            <a className="text-link" href={p.source} target="_blank" rel="noreferrer">
              Source code
              <ArrowUpRight size={13} />
            </a>
          )}
        </div>
      )}
    </div>
  );
}

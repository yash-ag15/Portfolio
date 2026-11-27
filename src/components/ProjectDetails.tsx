import type { Project } from "@/data/site";
import { Magnetic } from "./Magnetic";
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
      )}
    </div>
  );
}

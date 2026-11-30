import type { CodingProfile } from "@/data/site";
import { ArrowUpRight, Icon } from "./Icons";

/** LeetCode / CodeChef tiles, styled like the contact section's social tiles. */
export function CodingProfiles({ profiles }: { profiles: CodingProfile[] }) {
  if (!profiles.length) return null;

  return (
    <div className="profiles">
      <h3 className="profiles-title">Coding profiles</h3>
      <ul className="social-grid" aria-label="Coding profiles">
        {profiles.map((p) => (
          <li key={p.kind}>
            <a className="social-tile" href={p.href} target="_blank" rel="noreferrer" aria-label={`${p.label} profile, ${p.handle}`}>
              <span className="social-icon">
                <Icon kind={p.kind} size={18} />
              </span>
              <span className="social-text">
                <span className="social-label">{p.label}</span>
                <span className="social-handle">{p.note ? `${p.handle} · ${p.note}` : p.handle}</span>
              </span>
              <span className="social-arrow">
                <ArrowUpRight />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

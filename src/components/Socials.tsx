"use client";

import { useState } from "react";
import type { Social } from "@/data/site";
import { LocalTime } from "./ContactLinks";
import { ArrowUpRight, Icon } from "./Icons";
import { Magnetic } from "./Magnetic";

/** Copies text, and briefly reports success so the UI can say "Copied". */
function useCopy() {
  const [copied, setCopied] = useState<string | null>(null);
  const copy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      setTimeout(() => setCopied((c) => (c === key ? null : c)), 1800);
    } catch {
      /* clipboard blocked — nothing useful to do */
    }
  };
  return { copied, copy };
}

/** Row of round icon buttons under the name. */
export function SocialIcons({ email, socials }: { email: string; socials: Social[] }) {
  const { copied, copy } = useCopy();

  return (
    <ul className="icon-row" aria-label="Contact links">
      <li>
        <a className="icon-btn" href={`mailto:${email}`} aria-label={`Email ${email}`} data-tip="Email">
          <Icon kind="email" />
        </a>
      </li>
      {socials.map((s) => (
        <li key={s.kind}>
          {s.href ? (
            <a className="icon-btn" href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} data-tip={s.label}>
              <Icon kind={s.kind} />
            </a>
          ) : (
            <button
              className="icon-btn"
              onClick={() => copy(s.kind, s.handle)}
              aria-label={`Copy ${s.label} username ${s.handle}`}
              data-tip={copied === s.kind ? "Copied" : `${s.label}: ${s.handle}`}
              data-copied={copied === s.kind}
            >
              <Icon kind={s.kind} />
            </button>
          )}
        </li>
      ))}
    </ul>
  );
}

/** The contact section: a card with the main call to action, then social tiles. */
export function ContactPanel({
  email,
  socials,
  status,
  timezone,
  location,
  resume,
}: {
  email: string;
  socials: Social[];
  status: string;
  timezone: string;
  location: string;
  resume: string;
}) {
  const { copied, copy } = useCopy();

  return (
    <div className="contact-panel">
      <div className="contact-card">
        <h3 className="contact-title">Let&apos;s build something together</h3>
        <p className="contact-lead">
          Have a role, a project, or just a question? My inbox is open, and I usually reply within a day.
        </p>

        <div className="actions">
          <Magnetic>
            <a className="button button-solid button-icon" href={`mailto:${email}`}>
              <Icon kind="email" size={16} />
              Email me
            </a>
          </Magnetic>
          <button className="button button-icon" onClick={() => copy("email", email)} aria-live="polite">
            {copied === "email" ? (
              <>
                <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true">
                  <path d="m3 8.5 3 3 7-7" fill="none" stroke="currentColor" strokeWidth="1.6" />
                </svg>
                Copied
              </>
            ) : (
              <>
                <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true">
                  <rect x="5" y="5" width="8.5" height="8.5" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
                  <path d="M3 10.5V3.8C3 3.4 3.4 3 3.8 3h6.7" fill="none" stroke="currentColor" strokeWidth="1.4" />
                </svg>
                {email}
              </>
            )}
          </button>
        </div>

        <dl className="contact-facts">
          <div>
            <dt>Status</dt>
            <dd>
              <span className="status-dot" aria-hidden="true" />
              {status}
            </dd>
          </div>
          <div>
            <dt>Local time</dt>
            <dd>
              <LocalTime timezone={timezone} /> in {location}
            </dd>
          </div>
        </dl>
      </div>

      <ul className="social-grid" aria-label="Find me elsewhere">
        {socials.map((s) => {
          const inner = (
            <>
              <span className="social-icon">
                <Icon kind={s.kind} size={18} />
              </span>
              <span className="social-text">
                <span className="social-label">{s.label}</span>
                <span className="social-handle">{copied === s.kind ? "Username copied" : s.handle}</span>
              </span>
              {s.href ? (
                <span className="social-arrow">
                  <ArrowUpRight />
                </span>
              ) : (
                <span className="social-hint">{copied === s.kind ? "" : "Copy"}</span>
              )}
            </>
          );
          return (
            <li key={s.kind}>
              {s.href ? (
                <a className="social-tile" href={s.href} target="_blank" rel="noreferrer">
                  {inner}
                </a>
              ) : (
                <button className="social-tile" onClick={() => copy(s.kind, s.handle)} aria-live="polite">
                  {inner}
                </button>
              )}
            </li>
          );
        })}
        <li>
          <a className="social-tile" href={resume} download>
            <span className="social-icon">
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" />
                <path d="M14 3v5h5M12 11v6m0 0-2.5-2.5M12 17l2.5-2.5" />
              </svg>
            </span>
            <span className="social-text">
              <span className="social-label">Resume</span>
              <span className="social-handle">Download PDF</span>
            </span>
            <span className="social-arrow">
              <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M8 3v9m0 0-3.5-3.5M8 12l3.5-3.5M3.5 14h9" />
              </svg>
            </span>
          </a>
        </li>
      </ul>
    </div>
  );
}

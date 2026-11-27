"use client";

import { useState } from "react";
import type { Social } from "@/data/site";
import { ArrowUpRight, Icon } from "./Icons";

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

/** Full contact list for the bottom of the page. */
export function ContactList({ email, socials }: { email: string; socials: Social[] }) {
  const { copied, copy } = useCopy();

  return (
    <ul className="contact-list">
      <li>
        <div className="contact-item">
          <a className="contact-link" href={`mailto:${email}`}>
            <Icon kind="email" />
            <span className="contact-label">Email</span>
            <span className="contact-handle">{email}</span>
          </a>
          <button className="contact-copy" onClick={() => copy("email", email)} aria-live="polite">
            {copied === "email" ? "Copied" : "Copy"}
          </button>
        </div>
      </li>
      {socials.map((s) => (
        <li key={s.kind}>
          {s.href ? (
            <a className="contact-link" href={s.href} target="_blank" rel="noreferrer">
              <Icon kind={s.kind} />
              <span className="contact-label">{s.label}</span>
              <span className="contact-handle">{s.handle}</span>
              <ArrowUpRight />
            </a>
          ) : (
            <button className="contact-link" onClick={() => copy(s.kind, s.handle)} aria-live="polite">
              <Icon kind={s.kind} />
              <span className="contact-label">{s.label}</span>
              <span className="contact-handle">{copied === s.kind ? "Username copied" : s.handle}</span>
              <span className="contact-hint">{copied === s.kind ? "" : "Copy"}</span>
            </button>
          )}
        </li>
      ))}
    </ul>
  );
}

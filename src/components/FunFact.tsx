"use client";

import { useState } from "react";

/** A fact with a little button that cycles through conversation starters. */
export function FunFact({ label, value, topics }: { label: string; value: string; topics: string[] }) {
  const [i, setI] = useState(0);

  return (
    <div className="fact-fun">
      <dt>{label}</dt>
      <dd>{value}</dd>
      <dd className="fact-topic">
        <span key={i} className="fact-topic-text" aria-live="polite">
          “{topics[i]}”
        </span>
        <button type="button" className="fact-topic-next" onClick={() => setI((n) => (n + 1) % topics.length)}>
          <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M13 8a5 5 0 1 1-1.5-3.6M13 2.5v2.8h-2.8" />
          </svg>
          Another theory
        </button>
      </dd>
    </div>
  );
}

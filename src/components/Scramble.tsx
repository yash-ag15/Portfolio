"use client";

import Link from "next/link";
import { useRef } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&@$*+=/<>{}[]";

/** A link whose letters shuffle through random glyphs, then resolve, on hover. */
export function ScrambleLink({
  href,
  children,
  className,
  current,
  onClick,
}: {
  href: string;
  children: string;
  className?: string;
  current?: boolean;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}) {
  const textRef = useRef<HTMLSpanElement>(null);
  const timer = useRef<number>(0);

  const run = () => {
    const el = textRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    clearInterval(timer.current);
    let frame = 0;
    const total = children.length * 2 + 4;
    timer.current = window.setInterval(() => {
      frame++;
      el.textContent = Array.from(children)
        .map((ch, i) => {
          if (ch === " ") return " ";
          if (frame / 2 > i + 2) return ch;
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        })
        .join("");
      if (frame >= total) {
        clearInterval(timer.current);
        el.textContent = children;
      }
    }, 28);
  };

  return (
    <Link
      href={href}
      className={`scramble ${className ?? ""}`}
      aria-current={current ? "location" : undefined}
      onPointerEnter={run}
      onFocus={run}
      onClick={onClick}
    >
      {/* Invisible copy holds the width so the shuffle never shifts the layout. */}
      <span className="scramble-sizer" aria-hidden="true">
        {children}
      </span>
      <span ref={textRef} className="scramble-text">
        {children}
      </span>
    </Link>
  );
}

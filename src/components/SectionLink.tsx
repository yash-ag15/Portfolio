"use client";

import Link from "next/link";
import { useEffect } from "react";
import { HOME, queueSection, scrollToSection, takeQueuedSection, type SectionId } from "@/lib/routes";

/**
 * Click handler for links to a home-page section. On the home page it just
 * scrolls there (the address stays "/"). Elsewhere it lets the link go to "/"
 * and has the home page scroll to the section when it opens.
 */
export function sectionClick(to: SectionId | null) {
  return (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (window.location.pathname !== HOME) {
      queueSection(to);
      return;
    }
    e.preventDefault();
    scrollToSection(to);
  };
}

/** A link to a home-page section (null = top of the page). Its URL is always "/". */
export function SectionLink({
  to,
  onClick,
  ...props
}: { to: SectionId | null } & Omit<React.ComponentProps<typeof Link>, "href">) {
  const jump = sectionClick(to);
  return (
    <Link
      href={HOME}
      {...props}
      onClick={(e) => {
        onClick?.(e);
        jump(e);
      }}
    />
  );
}

/** On the home page: scrolls to the section a link on another page asked for. */
export function SectionScroll() {
  useEffect(() => {
    const id = takeQueuedSection();
    if (!id) return;
    const raf = requestAnimationFrame(() => scrollToSection(id, "instant"));
    return () => cancelAnimationFrame(raf);
  }, []);

  return null;
}

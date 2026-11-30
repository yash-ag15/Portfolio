"use client";

import Link from "next/link";
import { useEffect } from "react";
import { HOME, isHomePath, isSection, jumpToSection, scrollToSection, sectionHref, type SectionId } from "@/lib/routes";

/**
 * Click handler for links to a home-page section. On the home page it scrolls
 * there and updates the URL in place; elsewhere it lets the link navigate.
 */
export function sectionClick(to: SectionId | null) {
  return (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (!isHomePath(window.location.pathname)) return;
    if (to && !document.getElementById(to)) return;
    e.preventDefault();
    jumpToSection(to);
  };
}

/** A link to a home-page section by its own URL, e.g. /contact (null = top of the page). */
export function SectionLink({
  to,
  onClick,
  ...props
}: { to: SectionId | null } & Omit<React.ComponentProps<typeof Link>, "href">) {
  const jump = sectionClick(to);
  return (
    <Link
      href={sectionHref(to)}
      {...props}
      onClick={(e) => {
        onClick?.(e);
        jump(e);
      }}
    />
  );
}

/**
 * Brings the page to the section in the URL when it opens (e.g. /skills), and
 * follows the Back / Forward buttons between section URLs.
 */
export function SectionScroll({ section }: { section?: SectionId }) {
  useEffect(() => {
    if (!section) return;
    const raf = requestAnimationFrame(() => scrollToSection(section, "instant"));
    return () => cancelAnimationFrame(raf);
  }, [section]);

  useEffect(() => {
    const onPop = () => {
      const path = window.location.pathname;
      const id = path.slice(1);
      if (path === HOME) scrollToSection(null);
      else if (isSection(id)) scrollToSection(id);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  return null;
}

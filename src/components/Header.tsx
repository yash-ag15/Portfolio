"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { ScrambleLink } from "./Scramble";

const readTheme = () => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");
const subscribeTheme = (cb: () => void) => {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => mo.disconnect();
};

const links = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

/** Floating header bar. On the home page it highlights the section you're reading. */
export function Header({ name }: { name: string }) {
  const pathname = usePathname();
  const home = pathname === "/";
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll spy: whichever section crosses the middle of the screen is "current".
  useEffect(() => {
    if (!home) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>("main section[id], main .intro"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const id = e.target.id;
          setSection(links.some((l) => l.id === id) ? id : null);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [home]);

  const current = home ? section : pathname.startsWith("/projects") ? "projects" : null;
  const href = (id: string) => (home ? `#${id}` : `/#${id}`);

  return (
    <>
      <header className="header" data-scrolled={scrolled || open}>
        <Link href="/" className="header-name">
          {name}
        </Link>

        <nav aria-label="Main" className="header-nav">
          {links.map((l) => (
            <ScrambleLink key={l.id} href={href(l.id)} current={current === l.id}>
              {l.label}
            </ScrambleLink>
          ))}
        </nav>

        <div className="header-actions">
          <ThemeToggle />
          <button
            className="menu-button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </header>

      <div id="mobile-menu" className="mobile-menu" data-open={open} inert={!open}>
        <nav aria-label="Mobile">
          {links.map((l, i) => (
            <Link
              key={l.id}
              href={href(l.id)}
              onClick={() => setOpen(false)}
              aria-current={current === l.id ? "location" : undefined}
              style={{ transitionDelay: `${open ? 120 + i * 50 : 0}ms` }}
            >
              {l.label}
            </Link>
          ))}
          <Link href="/projects" onClick={() => setOpen(false)} style={{ transitionDelay: `${open ? 370 : 0}ms` }}>
            All projects
          </Link>
        </nav>
      </div>
    </>
  );
}

export function setTheme(next: "light" | "dark") {
  const commit = () => {
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  };
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (document.startViewTransition && !reduced) document.startViewTransition(commit);
  else commit();
}

function ThemeToggle() {
  const theme = useSyncExternalStore(subscribeTheme, readTheme, () => null);

  return (
    <button
      className="theme-toggle"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
    >
      <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
        <circle cx="10" cy="10" r="8.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M10 1.75a8.25 8.25 0 0 1 0 16.5z" fill="currentColor" />
      </svg>
    </button>
  );
}

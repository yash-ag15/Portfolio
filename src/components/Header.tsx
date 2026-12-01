"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { HOME, isSection } from "@/lib/routes";
import { setTheme } from "@/lib/theme";
import { CommandPalette, openPalette } from "./CommandPalette";
import { ScrambleLink } from "./Scramble";
import { SectionLink, sectionClick } from "./SectionLink";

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
  const home = pathname === HOME;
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
  // Projects is the only link with its own page. The rest scroll the home page,
  // and the address stays "/".
  const href = (id: string) => (id === "projects" ? "/projects" : HOME);
  const click = (id: string) => (id !== "projects" && isSection(id) ? sectionClick(id) : undefined);

  return (
    <>
      <header className="header" data-scrolled={scrolled || open}>
        <SectionLink to={null} className="header-name">
          {name}
        </SectionLink>

        <nav aria-label="Main" className="header-nav">
          {links.map((l) => (
            <ScrambleLink key={l.id} href={href(l.id)} current={current === l.id} onClick={click(l.id)}>
              {l.label}
            </ScrambleLink>
          ))}
        </nav>

        <div className="header-actions">
          <PaletteButton />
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
      <CommandPalette />

      <div id="mobile-menu" className="mobile-menu" data-open={open} inert={!open}>
        <nav aria-label="Mobile">
          {links.map((l, i) => (
            <Link
              key={l.id}
              href={href(l.id)}
              onClick={(e) => {
                setOpen(false);
                click(l.id)?.(e);
              }}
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

const subscribeNothing = () => () => {};
const isMac = () => /Mac|iPhone|iPad/.test(navigator.platform);

/** Search button that opens the command menu, with its keyboard shortcut. */
function PaletteButton() {
  const mac = useSyncExternalStore(subscribeNothing, isMac, () => false);
  return (
    <button className="palette-trigger" onClick={openPalette} aria-label="Open command menu" aria-keyshortcuts="Control+K Meta+K">
      <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
      <kbd>{mac ? "⌘K" : "Ctrl K"}</kbd>
    </button>
  );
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

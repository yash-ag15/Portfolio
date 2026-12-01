"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { site } from "@/data/site";
import { projectHref } from "@/lib/projects";
import { HOME, queueSection, scrollToSection, type SectionId } from "@/lib/routes";
import { toggleTheme } from "@/lib/theme";

type Command = { id: string; group: string; label: string; hint?: string; run: () => void | "keep-open" };

/** Opens the command menu from anywhere (e.g. the header button). */
export const openPalette = () => window.dispatchEvent(new Event("palette:open"));

// Projects isn't listed here: it has its own page, under "All projects".
const SECTIONS = [
  ["about", "About"],
  ["experience", "Experience"],
  ["achievements", "Achievements"],
  ["education", "Education"],
  ["skills", "Skills"],
  ["terminal", "Terminal"],
  ["contact", "Contact"],
] as const;

/**
 * A quick-jump menu: Ctrl/⌘ + K (or "/") opens it, type to filter, arrow keys
 * to move, Enter to run. Jumps to sections and projects, copies the email,
 * opens profiles and the resume, and switches the theme.
 */
export function CommandPalette() {
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const close = () => {
    setOpen(false);
    setQuery("");
    setActive(0);
    setCopied(false);
  };

  const commands = useMemo<Command[]>(() => {
    const goSection = (id: SectionId) => () => {
      if (pathname === HOME) scrollToSection(id);
      else {
        queueSection(id);
        router.push(HOME);
      }
    };
    const external = (href: string) => () => void window.open(href, "_blank", "noopener");
    return [
      ...SECTIONS.map(([id, label]) => ({ id: `s-${id}`, group: "Go to", label, run: goSection(id) })),
      { id: "p-all", group: "Projects", label: "All projects", hint: "/projects", run: () => router.push("/projects") },
      ...site.projects.map((p) => ({
        id: `p-${p.name}`,
        group: "Projects",
        label: p.name,
        hint: p.summary,
        run: () => router.push(projectHref(p)),
      })),
      {
        id: "c-copy",
        group: "Contact",
        label: "Copy email address",
        hint: site.email,
        run: () => {
          void navigator.clipboard?.writeText(site.email);
          setCopied(true);
          setTimeout(close, 700);
          return "keep-open" as const;
        },
      },
      { id: "c-mail", group: "Contact", label: "Send me an email", run: () => void (window.location.href = `mailto:${site.email}`) },
      ...site.socials
        .filter((s) => s.href)
        .map((s) => ({ id: `c-${s.kind}`, group: "Contact", label: `Open ${s.label}`, hint: s.handle, run: external(s.href!) })),
      ...site.codingProfiles.map((p) => ({
        id: `p-${p.kind}`,
        group: "Coding profiles",
        label: `Open ${p.label}`,
        hint: p.handle,
        run: external(p.href),
      })),
      { id: "g-resume", group: "General", label: "Download resume", run: external(site.resume) },
      { id: "g-theme", group: "General", label: "Switch light / dark theme", run: toggleTheme },
    ];
  }, [pathname, router]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((c) => `${c.group} ${c.label} ${c.hint ?? ""}`.toLowerCase().includes(q));
  }, [commands, query]);

  // Global shortcuts: Ctrl/⌘+K anywhere, or "/" when not typing.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement | null)?.closest("input, textarea, [contenteditable='true']");
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === "/" && !typing && !open) {
        e.preventDefault();
        setOpen(true);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("palette:open", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("palette:open", onOpen);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    inputRef.current?.focus();
    return () => {
      document.body.style.overflow = "";
      prev?.focus?.();
    };
  }, [open]);

  // Keep the highlighted row in view.
  useEffect(() => {
    listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  if (!open) return null;

  const run = (c: Command | undefined) => {
    if (!c) return;
    const keep = c.run();
    if (keep !== "keep-open") close();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      run(results[active]);
    }
  };

  let lastGroup = "";
  return (
    <div className="palette-backdrop" onMouseDown={(e) => e.target === e.currentTarget && close()}>
      <div className="palette" role="dialog" aria-modal="true" aria-label="Command menu" onKeyDown={onKeyDown}>
        <div className="palette-search">
          <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            placeholder="Search sections, projects, links…"
            aria-label="Search commands"
            aria-controls="palette-list"
            aria-activedescendant={results[active] ? `cmd-${results[active].id}` : undefined}
            spellCheck={false}
            autoComplete="off"
          />
          <kbd>Esc</kbd>
        </div>

        <ul id="palette-list" ref={listRef} className="palette-list" role="listbox">
          {results.length === 0 && <li className="palette-empty">No results for “{query}”</li>}
          {results.map((c, i) => {
            const head = c.group !== lastGroup ? c.group : null;
            lastGroup = c.group;
            return (
              <li key={c.id} role="presentation">
                {head && <p className="palette-group">{head}</p>}
                <div
                  id={`cmd-${c.id}`}
                  role="option"
                  aria-selected={i === active}
                  data-index={i}
                  className="palette-item"
                  onMouseMove={() => setActive(i)}
                  onClick={() => run(c)}
                >
                  <span className="palette-label">{c.id === "c-copy" && copied ? "Copied to clipboard" : c.label}</span>
                  {c.hint && <span className="palette-hint">{c.hint}</span>}
                </div>
              </li>
            );
          })}
        </ul>

        <div className="palette-foot">
          <span>
            <kbd>↑</kbd>
            <kbd>↓</kbd> to move
          </span>
          <span>
            <kbd>Enter</kbd> to open
          </span>
          <span>
            <kbd>Esc</kbd> to close
          </span>
        </div>
      </div>
    </div>
  );
}

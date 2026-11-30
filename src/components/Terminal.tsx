"use client";

import { useEffect, useRef, useState } from "react";
import type { Site } from "@/data/site";
import { setTheme } from "@/lib/theme";

type Line = { kind: "in" | "out" | "err"; text: string };

const COMMANDS = ["help", "about", "projects", "skills", "experience", "contact", "socials", "profiles", "resume", "theme", "whoami", "ls", "date", "echo", "clear"];
const SUGGESTED = ["help", "about", "projects", "contact", "sudo hire yash"];

export function Terminal({ site, user }: { site: Site; user: string }) {
  const [lines, setLines] = useState<Line[]>([
    { kind: "out", text: `Welcome to ${site.name.first}'s portfolio, version 2026.` },
    { kind: "out", text: "Type 'help' to see what you can do, or tap a suggestion below." },
  ]);
  const [value, setValue] = useState("");
  const history = useRef<string[]>([]);
  const cursor = useRef(-1);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const body = bodyRef.current;
    if (body) body.scrollTop = body.scrollHeight;
  }, [lines]);

  const respond = (raw: string): Line[] | "clear" => {
    const input = raw.trim();
    const [cmd, ...rest] = input.split(/\s+/);
    const arg = rest.join(" ");
    const out = (...t: string[]): Line[] => t.map((text) => ({ kind: "out", text }));

    switch (cmd?.toLowerCase()) {
      case "":
        return [];
      case "help":
        return out(
          "about        who I am",
          "projects     things I've built",
          "skills       languages and tools I use",
          "experience   where I've worked",
          "contact      how to reach me",
          "socials      where else to find me",
          "profiles     my LeetCode and CodeChef",
          "resume       download my resume",
          "theme        invert the colours",
          "clear        clear the screen",
        );
      case "about":
        return out(...site.about);
      case "projects":
      case "work":
        return out(...site.projects.map((p) => `${p.name.padEnd(24)}${p.summary}`));
      case "skills":
      case "stack":
        return out(...site.stack.map((g) => `${(g.group + ":").padEnd(17)}${g.items.join(", ")}`));
      case "experience":
        return out(...site.experience.map((j) => `${j.dates.padEnd(13)}${j.role}, ${j.company}`));
      case "contact":
        return out(`Email: ${site.email}`, "Or type 'socials' for other places to find me.");
      case "socials":
        return out(...site.socials.map((s) => `${s.label.padEnd(11)}${s.href ?? `${s.handle} (username)`}`));
      case "profiles":
      case "leetcode":
      case "codechef":
        return out(...site.codingProfiles.map((p) => `${p.label.padEnd(11)}${p.href}`));
      case "resume":
      case "cv":
        window.open(site.resume, "_blank");
        return out("Opening resume in a new tab.");
      case "theme": {
        const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
        setTheme(next);
        return out(`Switched to the ${next} theme.`);
      }
      case "whoami":
        return out("guest — but you're welcome here.");
      case "ls":
        return out("about.txt   projects/   resume.pdf   contact.md");
      case "cat":
        if (arg === "about.txt") return out(...site.about);
        if (arg === "contact.md") return out(`Email: ${site.email}`);
        return [{ kind: "err", text: `cat: ${arg || "(nothing)"}: No such file. Try 'ls'.` }];
      case "date":
        return out(new Date().toString());
      case "echo":
        return out(arg);
      case "sudo":
        if (/hire/i.test(arg)) return out("Permission granted. Opening your email app…", `→ ${site.email}`);
        return [{ kind: "err", text: "Permission denied. Nice try, though." }];
      case "clear":
        return "clear";
      default:
        return [{ kind: "err", text: `Command not found: ${cmd}. Type 'help' to see available commands.` }];
    }
  };

  const run = (raw: string) => {
    const result = respond(raw);
    if (raw.trim()) history.current.unshift(raw.trim());
    cursor.current = -1;
    setValue("");
    if (result === "clear") {
      setLines([]);
      return;
    }
    if (/^sudo\s+.*hire/i.test(raw.trim())) window.location.href = `mailto:${site.email}`;
    setLines((prev) => [...prev, { kind: "in", text: raw }, ...result]);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      run(value);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const next = Math.min(cursor.current + 1, history.current.length - 1);
      if (next >= 0) {
        cursor.current = next;
        setValue(history.current[next]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = cursor.current - 1;
      cursor.current = Math.max(next, -1);
      setValue(next >= 0 ? history.current[next] : "");
    } else if (e.key === "Tab" && value) {
      const match = COMMANDS.find((c) => c.startsWith(value.toLowerCase()));
      if (match) {
        e.preventDefault();
        setValue(match);
      }
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      setLines([]);
    }
  };

  return (
    <div className="terminal">
      <div className="terminal-bar">
        <span className="terminal-lights" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span>guest@{user.toLowerCase()} — portfolio</span>
      </div>
      <div ref={bodyRef} className="terminal-body" onClick={() => inputRef.current?.focus()} aria-live="polite">
        {lines.map((l, i) => (
          <p key={i} className={`terminal-line is-${l.kind}`}>
            {l.kind === "in" && <span className="terminal-prompt">$</span>}
            {l.text}
          </p>
        ))}
        <label className="terminal-input">
          <span className="terminal-prompt" aria-hidden="true">
            $
          </span>
          <span className="visually-hidden">Type a command</span>
          <input
            ref={inputRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={onKeyDown}
            spellCheck={false}
            autoCapitalize="off"
            autoComplete="off"
            autoCorrect="off"
            enterKeyHint="send"
          />
        </label>
      </div>
      <div className="terminal-suggestions" aria-label="Suggested commands">
        {SUGGESTED.map((s) => (
          <button key={s} onClick={() => run(s)}>
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}

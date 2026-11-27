// ─────────────────────────────────────────────────────────────
// Everything personal lives here. Edit this file to make the
// portfolio yours — no component changes needed.
// ─────────────────────────────────────────────────────────────

export type CoverPattern = "halftone" | "rings" | "waves" | "blocks";

export type Project = {
  name: string;
  year: string;
  summary: string;
  description: string;
  role: string;
  stack: string[];
  live?: string;
  source?: string;
  /** Generated black-and-white cover art. Ignored when `image` is set. */
  pattern: CoverPattern;
  /** Optional screenshot, e.g. "/projects/ledgerly.png" inside /public. */
  image?: string;
};

export type Job = { dates: string; role: string; company: string; points: string[] };

export type SocialKind = "linkedin" | "github" | "discord" | "x" | "instagram";

export type Social = {
  kind: SocialKind;
  label: string;
  handle: string;
  /** Leave empty for Discord to copy your username instead of opening a link. */
  href?: string;
};

export const site = {
  name: { first: "Yash", last: "Agrawal" },
  role: "Full-stack developer",
  location: "India",
  timezone: "Asia/Kolkata",
  url: "https://yashagrawal.dev", // used for SEO metadata
  email: "hello@yashagrawal.dev",
  resume: "/resume.pdf", // drop your PDF into /public/resume.pdf
  // Your photo. Put it in /public (e.g. /public/me.jpg) and change this to "/me.jpg".
  // A square-ish photo with your face centred works best.
  photo: "/me.svg",
  status: "Open to full-time roles and freelance work",

  intro:
    "I build fast, considered web products — from the database schema to the last pixel of the interface. I care about software that feels quiet and obvious to use.",

  about: [
    "I started programming by breaking things in the browser's dev tools, and never really stopped. Today I work across the stack with TypeScript, React and Node, and I'm most at home where product thinking meets engineering.",
    "I like small teams, clear writing, and shipping often. When a problem gets fuzzy, I prototype until it isn't.",
  ],

  facts: [
    { label: "Based in", value: "India, working remotely" },
    { label: "Education", value: "B.Tech, Computer Science" },
    { label: "Currently", value: "Learning Rust and systems design" },
    { label: "Away from the keyboard", value: "Film photography and long walks" },
  ],

  stack: [
    { group: "Languages", items: ["TypeScript", "JavaScript", "Python", "SQL", "Go"] },
    { group: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "Framer Motion", "Three.js"] },
    { group: "Backend", items: ["Node.js", "Express", "PostgreSQL", "Prisma", "Redis", "GraphQL"] },
    { group: "Tools and cloud", items: ["Git", "Docker", "AWS", "Vercel", "Figma", "Linux"] },
  ],

  projects: [
    {
      name: "Ledgerly",
      year: "2026",
      summary: "Expense tracking for small teams",
      description:
        "A shared expense tracker that splits bills, reconciles balances and exports clean reports. Built real-time sync with optimistic updates so the app feels instant on slow networks.",
      role: "Design and full-stack development",
      stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "WebSockets"],
      live: "https://example.com",
      source: "https://github.com/",
      pattern: "halftone",
    },
    {
      name: "Mono Notes",
      year: "2025",
      summary: "A markdown notes app that works offline",
      description:
        "Local-first notes with full-text search, backlinks and end-to-end encrypted sync. Data lives in IndexedDB and syncs through a small CRDT layer.",
      role: "Solo project",
      stack: ["React", "IndexedDB", "Yjs", "Cloudflare Workers"],
      live: "https://example.com",
      source: "https://github.com/",
      pattern: "waves",
    },
    {
      name: "Pathfinder",
      year: "2025",
      summary: "Visualizer for graph search algorithms",
      description:
        "An interactive playground for BFS, DFS, Dijkstra and A*. Draw walls, drag start and end points, and watch each algorithm explore the grid step by step.",
      role: "Solo project",
      stack: ["TypeScript", "Canvas API", "Vite"],
      live: "https://example.com",
      source: "https://github.com/",
      pattern: "blocks",
    },
    {
      name: "Shortcut",
      year: "2024",
      summary: "URL shortener with click analytics",
      description:
        "A self-hostable link shortener with custom slugs, QR codes and a privacy-friendly analytics dashboard. Handles redirects at the edge for low latency.",
      role: "Backend and infrastructure",
      stack: ["Node.js", "Redis", "Docker", "Chart.js"],
      source: "https://github.com/",
      pattern: "rings",
    },
  ] satisfies Project[],

  experience: [
    {
      dates: "2025 – Now",
      role: "Software engineer",
      company: "Company name",
      points: [
        "Built and shipped the customer dashboard used by 10k+ monthly users.",
        "Cut page load time by 40% by moving data fetching to the server.",
      ],
    },
    {
      dates: "2024 – 2025",
      role: "Frontend developer intern",
      company: "Company name",
      points: [
        "Rebuilt the design system in React with accessible components.",
        "Wrote end-to-end tests that caught regressions before every release.",
      ],
    },
    {
      dates: "2023 – 2024",
      role: "Freelance web developer",
      company: "Self-employed",
      points: ["Designed and built websites for local businesses and early-stage startups."],
    },
  ] satisfies Job[],

  socials: [
    { kind: "linkedin", label: "LinkedIn", handle: "in/yashagrawal", href: "https://www.linkedin.com/in/yashagrawal" },
    { kind: "github", label: "GitHub", handle: "@yashagrawal", href: "https://github.com/yashagrawal" },
    { kind: "discord", label: "Discord", handle: "yashagrawal" },
    { kind: "x", label: "X", handle: "@yashagrawal", href: "https://x.com/yashagrawal" },
    { kind: "instagram", label: "Instagram", handle: "@yashagrawal", href: "https://www.instagram.com/yashagrawal" },
  ] satisfies Social[],
};

export type Site = typeof site;

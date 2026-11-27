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
  /** Tech used. Leave empty to hide the "Built with" row. */
  stack: string[];
  /** What the project does, shown as tags. Optional. */
  features?: string[];
  live?: string;
  source?: string;
  /** Generated black-and-white cover art. Ignored when `image` is set. */
  pattern: CoverPattern;
  /** Optional screenshot, e.g. "/projects/ledgerly.png" inside /public. */
  image?: string;
};

export type Job = {
  dates: string;
  role: string;
  company: string;
  /** e.g. "Remote" or "Indore, India". Optional. */
  location?: string;
  /** Small label such as "Internship" or "Leadership". Optional. */
  kind?: string;
  points: string[];
  /** Tech used in the role, shown with logos. Optional. */
  stack?: string[];
};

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
  // Your photo, in /public. A square crop with your face near the middle works best.
  photo: "/me.jpg",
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

  // Skills from your CV. Names must match src/components/SkillIcon.tsx to show a logo.
  stack: [
    { group: "Languages", items: ["Java", "Python", "JavaScript", "C", "TypeScript"] },
    { group: "Frameworks", items: ["Spring Boot", "React.js", "Drizzle ORM", "Bun"] },
    { group: "Databases", items: ["PostgreSQL", "pgvector", "Redis"] },
    { group: "Tools", items: ["Git", "GitHub", "Postman", "Docker", "Ollama"] },
    {
      group: "Concepts",
      items: ["Data Structures and Algorithms", "OOP", "REST APIs", "SQL", "Database Indexing", "RAG", "Vector Search", "LLMs"],
    },
  ],

  // The first project is featured; the rest appear under "See more projects".
  projects: [
    {
      name: "Monofolio",
      year: "2026",
      summary: "One profile, every dev document you need",
      description:
        "Monofolio turns one profile into a portfolio website, an ATS-ready resume, cover letters, a GitHub README and a shareable dev card, with AI that builds the look you describe. It's made for college developers: free, and no sign-up needed to start.",
      role: "Designed and built it",
      stack: ["Next.js", "React.js", "PostgreSQL", "LLM APIs"],
      features: ["Portfolio website", "ATS-ready resume", "Cover letters", "GitHub README", "Dev card", "AI themes"],
      live: "https://monofolio.in",
      pattern: "halftone",
      image: "/projects/monofolio.jpg",
    },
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

  // From your CV. Newest first.
  experience: [
    {
      dates: "May 2026 – Jul 2026",
      role: "Software Engineer Intern",
      company: "Remote DBA India Pvt. Ltd.",
      location: "Remote",
      kind: "Internship",
      points: [
        "Developed backend modules in TypeScript to analyze SQL queries and extract access patterns including joins, filters, sorting, grouping, and projection metadata.",
        "Implemented PostgreSQL index fitness evaluation by matching query access patterns against existing indexes to identify optimization opportunities.",
        "Designed and implemented a rule-based recommendation engine to generate missing, covering, partial, and expression index recommendations with executable SQL statements.",
        "Validated the recommendation engine across diverse SQL workloads covering joins, aggregations, sorting, and filtering scenarios to improve recommendation accuracy.",
      ],
      stack: ["TypeScript", "PostgreSQL", "SQL", "Database Indexing"],
    },
    {
      dates: "Jan 2024 – Present",
      role: "Placement Coordinator",
      company: "Shri G. S. Institute of Technology and Science",
      location: "Indore, India",
      kind: "Leadership",
      points: [
        "Coordinated campus recruitment drives, facilitated recruiter communication, and supported students throughout the placement process.",
      ],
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

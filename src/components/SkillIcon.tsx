import {
  siBun,
  siC,
  siCloudinary,
  siDocker,
  siDrizzle,
  siGit,
  siGithub,
  siGooglegemini,
  siJavascript,
  siNextdotjs,
  siNodedotjs,
  siOllama,
  siOpenjdk,
  siPosthog,
  siPostgresql,
  siPostman,
  siPrisma,
  siPython,
  siReact,
  siReactquery,
  siRedis,
  siSpringboot,
  siTailwindcss,
  siThreedotjs,
  siTypescript,
  siVite,
} from "simple-icons";

type Brand = { path: string; hex: string };

// Brand logos (Simple Icons, CC0), keyed by the skill name used in src/data/site.ts.
const BRANDS: Record<string, Brand> = {
  Java: { ...siOpenjdk, hex: "ED8B00" }, // Java's orange, not OpenJDK's black
  Python: siPython,
  JavaScript: siJavascript,
  C: siC,
  TypeScript: siTypescript,
  "Spring Boot": siSpringboot,
  "React.js": siReact,
  React: siReact,
  "Drizzle ORM": siDrizzle,
  Bun: siBun,
  PostgreSQL: siPostgresql,
  Redis: siRedis,
  Git: siGit,
  GitHub: siGithub,
  Postman: siPostman,
  Docker: siDocker,
  Ollama: siOllama,
  "Next.js": siNextdotjs,
  "Node.js": siNodedotjs,
  "Tailwind CSS": siTailwindcss,
  Prisma: siPrisma,
  Vite: siVite,
  Cloudinary: siCloudinary,
  "Three.js": siThreedotjs,
  "React Query": siReactquery,
  "Gemini Embeddings": siGooglegemini,
  Gemini: siGooglegemini,
  PostHog: siPosthog,
};

// Line icons for skills that have no logo. Optional colour per icon.
const LINES: Record<string, { color?: string; icon: React.ReactNode }> = {
  pgvector: {
    color: "#4169E1",
    icon: (
      <>
        <path d="M4 20 18 6M18 6h-5M18 6v5" />
        <path d="M4 20 9 5M9 5 6.5 8M9 5l2.6 2.8" />
        <circle cx="4" cy="20" r="1.2" />
      </>
    ),
  },
  "Data Structures and Algorithms": {
    icon: (
      <>
        <circle cx="12" cy="5" r="2.2" />
        <circle cx="6" cy="18" r="2.2" />
        <circle cx="18" cy="18" r="2.2" />
        <path d="M10.8 6.9 7.2 16M13.2 6.9 16.8 16M8.2 18h7.6" />
      </>
    ),
  },
  OOP: { icon: <path d="M12 3 20 7.5v9L12 21l-8-4.5v-9L12 3Zm0 9 8-4.5M12 12v9M12 12 4 7.5" /> },
  "REST APIs": { icon: <path d="M4 8h15m0 0-3.5-3.5M19 8l-3.5 3.5M20 16H5m0 0 3.5-3.5M5 16l3.5 3.5" /> },
  SQL: {
    icon: (
      <>
        <ellipse cx="12" cy="6" rx="7" ry="3" />
        <path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3" />
      </>
    ),
  },
  "Database Indexing": {
    icon: <path d="M9 6h11M9 12h11M9 18h11M4 5.5h1.5v1.5H4zM4 11.25h1.5v1.5H4zM4 17h1.5v1.5H4z" />,
  },
  RAG: {
    icon: (
      <>
        <path d="M13 21H6V3h8l4 4v4M14 3v4h4" />
        <circle cx="16" cy="16" r="3" />
        <path d="m18.2 18.2 2.8 2.8" />
      </>
    ),
  },
  "Vector Search": {
    icon: (
      <>
        <circle cx="10.5" cy="10.5" r="6.5" />
        <path d="m15.2 15.2 5.3 5.3" />
        <circle cx="8.5" cy="9" r=".9" fill="currentColor" />
        <circle cx="12.5" cy="11" r=".9" fill="currentColor" />
        <circle cx="10" cy="13" r=".9" fill="currentColor" />
      </>
    ),
  },
  LLMs: {
    icon: (
      <path d="M11 3.5 12.8 9 18 11l-5.2 2L11 18.5 9.2 13 4 11l5.2-2L11 3.5ZM18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2Z" />
    ),
  },
  "LLM APIs": {
    icon: (
      <path d="M11 3.5 12.8 9 18 11l-5.2 2L11 18.5 9.2 13 4 11l5.2-2L11 3.5ZM18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2Z" />
    ),
  },
};

/** Relative luminance of a hex colour, 0 (black) to 1 (white). */
function luminance(hex: string) {
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/**
 * Coloured icon for a skill. Near-black logos switch to white in dark mode and
 * very light logos get a faint outline in light mode, so every icon stays visible.
 * Renders nothing for skills without an icon.
 */
export function SkillIcon({ name, size = 15 }: { name: string; size?: number }) {
  const brand = BRANDS[name];
  if (brand) {
    const lum = luminance(brand.hex);
    const tone = lum < 0.04 ? "dark" : lum > 0.6 ? "light" : undefined;
    return (
      <svg
        className="skill-icon is-brand"
        data-tone={tone}
        style={{ "--brand": `#${brand.hex}` } as React.CSSProperties}
        viewBox="0 0 24 24"
        width={size}
        height={size}
        fill="currentColor"
        aria-hidden="true"
      >
        <path d={brand.path} />
      </svg>
    );
  }
  const line = LINES[name];
  if (line) {
    return (
      <svg
        className={line.color ? "skill-icon is-brand" : "skill-icon"}
        style={line.color ? ({ "--brand": line.color } as React.CSSProperties) : undefined}
        viewBox="0 0 24 24"
        width={size}
        height={size}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {line.icon}
      </svg>
    );
  }
  return null;
}

// ─────────────────────────────────────────────────────────────
// Everything personal lives here. Edit this file to make the
// portfolio yours — no component changes needed.
// ─────────────────────────────────────────────────────────────

export type Project = {
  name: string;
  /** Leave empty to hide. */
  year?: string;
  summary: string;
  description: string;
  role: string;
  /** Tech used. Leave empty to hide the "Built with" row. */
  stack: string[];
  /** What the project does, shown as tags. Optional. */
  features?: string[];
  /** Bullet points for the project's detail page ("What I built"). */
  highlights?: string[];
  live?: string;
  source?: string;
  /** More links, e.g. [{ label: "Frontend code", href: "..." }]. Optional. */
  links?: { label: string; href: string }[];
  /** Optional screenshot in /public, e.g. "/projects/meetai.jpg". Projects without one show no image. */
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
  /** Company logo in /public, e.g. "/logos/remote-dba.png". Falls back to initials. */
  logo?: string;
  points: string[];
  /** Tech used in the role, shown with logos. Optional. */
  stack?: string[];
};

export type Achievement = {
  /** The number that counts up, e.g. 1450. */
  value: number;
  /** Digits after the decimal point, e.g. 2 for 8.92. */
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: string;
  detail: string;
  icon: "file" | "trophy" | "cap" | "chart";
};

export type Education = {
  school: string;
  short: string;
  degree: string;
  dates: string;
  location: string;
  grade?: string;
  /** College logo or photo in /public, e.g. "/logos/sgsits.png". Falls back to initials. */
  logo?: string;
};

export type SocialKind = "linkedin" | "github" | "discord" | "x" | "instagram";

export type Social = {
  kind: SocialKind;
  label: string;
  handle: string;
  /** Leave empty for Discord to copy your username instead of opening a link. */
  href?: string;
};

export type ProfileKind = "leetcode" | "codechef";

export type CodingProfile = {
  kind: ProfileKind;
  label: string;
  handle: string;
  href: string;
  /** Short line under the handle, e.g. your rating. Optional. */
  note?: string;
};

export const site = {
  name: { first: "Yash", last: "Agrawal" },
  role: "Software engineer",
  location: "Indore, India",
  timezone: "Asia/Kolkata",
  url: "https://yashagrawal.dev", // used for SEO metadata
  email: "yashagrawal1215@gmail.com",
  resume: "/resume.pdf", // drop your PDF into /public/resume.pdf
  // Your photo, in /public. A square crop with your face near the middle works best.
  photo: "/me.jpg",
  // Optional character image for the landing page, standing in front of your name
  // (like the reference design). Use a PNG with a transparent background that you
  // have the rights to, e.g. "/hero.png" in /public. Empty = nothing.
  heroImage: "",
  // Image shown faded and in black and white behind your name on the landing page.
  // Empty = no background image. (The current image was supplied by you.)
  nameBackdrop: "/landing-bg.jpg",
  // Line under the name on the landing page.
  tagline: "Software engineer building backend systems and AI-powered products.",
  status: "Open to full-time roles and freelance work",

  // Wrap phrases in **double stars** to give them a marker highlight.
  intro:
    "I build **backend systems** and bring **AI** into them, so products don't just store data, they **understand** it. And I make the **frontend** look good too, because great code deserves a great outfit.",

  about: [
    "I'm Yash, a Computer Engineering student at Shri G. S. Institute of Technology and Science in Indore, graduating in 2028. I enjoy owning a product end to end, from the database schema to the user interface.",
    "In mid-2026 I interned at Remote DBA India, where I built a PostgreSQL index recommendation engine in TypeScript. It reads SQL workloads, checks them against existing indexes, and suggests the missing ones as ready-to-run SQL. I've also built Chat Hub, a real-time chat app on Spring Boot and WebSockets, and owned the hybrid search layer behind meetAI, a RAG project on pgvector.",
    "I recently built Monofolio, a platform that turns one profile into a portfolio website, an ATS-ready resume and a dev card. Before that, my College Resume Builder helped students create more than 1,450 resumes. Away from projects, I solve problems on LeetCode and CodeChef.",
  ],

  facts: [
    { label: "Based in", value: "Indore, India" },
    { label: "Studying", value: "B.Tech Computer Engineering" },
    { label: "Latest project", value: "Monofolio" },
    {
      label: "Away from the keyboard",
      value: "Anime and football. Always up for a One Piece theory discussion.",
      // Conversation starters; the button under this fact cycles through them.
      topics: [
        "What is the One Piece, really?",
        "Who's the strongest Yonko right now?",
        "What was Joy Boy's promise?",
        "Who gets the last Road Poneglyph?",
        "Messi or Ronaldo? Let's settle it.",
      ],
    },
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
      highlights: [
        "Built a full-stack career platform that turns one profile into a portfolio website, an ATS-ready resume and cover letters.",
        "Integrated LLM APIs through a rate-limited server proxy with SSE streaming, so portfolios can be generated from a prompt or an image.",
        "Developed an ATS checker with job keyword matching, PDF and Word resume parsing, and 50+ portfolio themes.",
      ],
      live: "https://monofolio.in",
      image: "/projects/monofolio.jpg",
    },
    {
      name: "Dhruva",
      year: "2026",
      summary: "Antarctic research-station digital twin for Smart India Hackathon",
      description:
        "A digital twin for India's Antarctic research stations, Bharati and Maitri, built for Smart India Hackathon. It brings station status, crew, supplies, logistics, equipment health and operational alerts into one place: an HQ dashboard for the big picture, and an interactive 3D model of each station for the detail.",
      role: "Smart India Hackathon team project",
      stack: ["React.js", "TypeScript", "Three.js", "Tailwind CSS", "Vite", "React Query"],
      features: ["HQ operations dashboard", "3D digital twin", "Supply forecasting", "Fuel what-if projection", "Operational alerts"],
      highlights: [
        "An HQ operations dashboard that compares the Bharati and Maitri stations side by side: live or offline state, crew, open actions, records waiting to sync, supplies to watch and weather.",
        "An interactive 3D digital twin of each station's facilities, from the power house and labs to fuel storage and the RO plant, linking every equipment warning to its physical zone with readings and recommended actions.",
        "Logistics tracking that estimates how long critical supplies will last and whether the next shipment arrives in time, with a suggested ordering window.",
        "A fuel-stock projection with a what-if scenario that shows the depletion point against the resupply window.",
      ],
      live: "https://dhruva-sandy.vercel.app/",
      source: "https://github.com/ranushka20/dhruva-antarctic-digital-twin",
      image: "/projects/dhruva.jpg",
    },
    {
      name: "Chat Hub",
      year: "2026",
      summary: "Real-time chat app with groups, presence and read receipts",
      description:
        "A full-stack real-time chat app. People can message one to one or in groups, send friend requests, share images, and see who's online, who's typing and when a message has been seen. The backend is a Spring Boot service with WebSockets, JWT authentication and PostgreSQL; the frontend is built in React.",
      role: "Designed and built it, backend and frontend",
      stack: ["Java", "Spring Boot", "PostgreSQL", "React.js", "Tailwind CSS", "Cloudinary"],
      features: ["One-to-one and group chats", "Friend requests", "Online presence", "Typing indicators", "Read receipts", "Image sharing"],
      highlights: [
        "Built a Spring Boot backend with REST APIs and STOMP over WebSockets, so messages arrive instantly in one-to-one and group chats.",
        "Secured both the REST endpoints and the WebSocket connection with Spring Security and JWT authentication.",
        "Added live presence, typing indicators and seen status, plus friend requests and group member management.",
        "Stored users, chats and messages in PostgreSQL with Spring Data JPA, and handled image uploads through Cloudinary.",
        "Built the React frontend with Vite and Tailwind CSS, using a SockJS/STOMP client for real-time updates.",
      ],
      live: "https://chat-hub-green.vercel.app/",
      links: [
        { label: "Frontend code", href: "https://github.com/yash-ag15/chat-app-frontend" },
        { label: "Backend code", href: "https://github.com/yash-ag15/chat-app" },
      ],
      image: "/projects/chat-hub.jpg",
    },
    {
      name: "meetAI",
      summary: "AI project memory built from meeting transcripts",
      description:
        "An AI project-memory platform that turns meeting transcripts into evidence-cited decisions, commitments and blockers. I owned the RAG retrieval layer: hybrid search on PostgreSQL and pgvector that fuses BM25 and vector similarity with reciprocal rank fusion in SQL, Gemini embeddings for semantic indexing, and a golden-query eval comparing vector, keyword and hybrid search.",
      role: "Co-built it; owned the RAG retrieval layer",
      stack: ["TypeScript", "PostgreSQL", "pgvector", "Gemini Embeddings", "LLMs"],
      features: ["Hybrid search", "BM25 + vector fusion", "Evidence citations", "Search evals"],
      source: "https://github.com/yash-ag15/qwen-proxy",
      highlights: [
        "Co-built an AI project-memory platform that turns meeting transcripts into evidence-cited decisions, commitments and blockers.",
        "Owned the RAG retrieval layer: hybrid search on PostgreSQL and pgvector, fusing BM25 and vector similarity with reciprocal rank fusion in SQL.",
        "Integrated Gemini embeddings for semantic indexing and built a golden-query eval comparing vector, keyword and hybrid search.",
      ],
    },
    {
      name: "College Resume Builder",
      summary: "Academic CV builder for college students",
      description:
        "A client-side CV generator for students. It paginates content across pages as it grows, exports print-accurate PDFs, saves progress in the browser so nothing is lost, and tracks usage with PostHog. Students have generated more than 1,450 resumes with it.",
      role: "Designed and built it",
      stack: ["TypeScript", "React.js", "Tailwind CSS", "PostHog"],
      features: ["Dynamic pagination", "PDF export", "Autosave", "Usage analytics"],
      highlights: [
        "Built a client-side CV generator with React, TypeScript and Tailwind CSS, with PostHog for usage analytics.",
        "Implemented dynamic pagination with useLayoutEffect so content flows correctly across multiple pages.",
        "Developed a web-to-print export system for accurate PDFs with a consistent layout, and LocalStorage-based state persistence.",
        "Students have generated more than 1,450 resumes with it.",
      ],
      live: "https://cv-builder-canvas-rho.vercel.app/",
      // Source: https://github.com/yash-ag15/cv-canvas (private for now). Add it as source: "..." once the repo is public.
      image: "/projects/college-resume-builder.jpg",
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
      logo: "/logos/remote-dba.png",
      points: [
        "Developed backend modules in TypeScript to analyze SQL queries and extract access patterns including joins, filters, sorting, grouping, and projection metadata.",
        "Implemented PostgreSQL index fitness evaluation by matching query access patterns against existing indexes to identify optimization opportunities.",
        "Designed and implemented a rule-based recommendation engine to generate missing, covering, partial, and expression index recommendations with executable SQL statements.",
        "Validated the recommendation engine across diverse SQL workloads covering joins, aggregations, sorting, and filtering scenarios to improve recommendation accuracy.",
      ],
      stack: ["TypeScript", "PostgreSQL", "SQL", "Database Indexing"],
    },
  ] satisfies Job[],

  // From your CV. Numbers count up when they scroll into view.
  achievements: [
    { value: 1450, suffix: "+", label: "Resumes generated", detail: "by students using my College Resume Builder", icon: "file" },
    { value: 3, suffix: "rd", label: "Place", detail: "Mastercard Code for Change Hackathon", icon: "trophy" },
    { value: 8.92, decimals: 2, label: "CGPA", detail: "B.Tech in Computer Engineering", icon: "cap" },
    { value: 1413, label: "Max rating on CodeChef", detail: "2-star coder", icon: "chart" },
  ] satisfies Achievement[],

  // Competitive programming profiles, shown under Achievements.
  // TODO: replace the placeholder usernames with your real ones.
  codingProfiles: [
    {
      kind: "leetcode",
      label: "LeetCode",
      handle: "your-leetcode-username",
      href: "https://leetcode.com/u/your-leetcode-username/",
    },
    {
      kind: "codechef",
      label: "CodeChef",
      handle: "your-codechef-username",
      href: "https://www.codechef.com/users/your-codechef-username",
      note: "Max rating 1413 · 2★",
    },
  ] satisfies CodingProfile[],

  education: [
    {
      school: "Shri G. S. Institute of Technology and Science",
      short: "SGSITS",
      degree: "B.Tech in Computer Engineering",
      dates: "2024 – 2028",
      location: "Indore, India",
      grade: "CGPA 8.92",
      logo: "/logos/sgsits.png",
    },
  ] as Education[],

  socials: [
    { kind: "linkedin", label: "LinkedIn", handle: "in/yash-agrawal15", href: "https://www.linkedin.com/in/yash-agrawal15/" },
    { kind: "github", label: "GitHub", handle: "@yash-ag15", href: "https://github.com/yash-ag15" },
    { kind: "discord", label: "Discord", handle: "yashagrawal" },
    { kind: "x", label: "X", handle: "@yashagbuilds", href: "https://x.com/yashagbuilds" },
    { kind: "instagram", label: "Instagram", handle: "@yashagrawal", href: "https://www.instagram.com/yashagrawal" },
  ] satisfies Social[],
};

export type Site = typeof site;

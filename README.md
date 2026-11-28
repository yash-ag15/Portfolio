# Portfolio

A black-and-white developer portfolio built with Next.js: one c
entered column with normal-sized text and small interactive details.

- **Your photo** at the top, next to your name and contact links.
- **Contact everywhere:** icon buttons under your name, plus a full list at the bottom (Email, LinkedIn, GitHub, Discord, X, Instagram). Discord copies your username.
- **Skills with coloured logos** (Simple Icons); concepts get matching line icons. Add a logo for a new skill in `src/components/SkillIcon.tsx`.
- **Your name reacts to the cursor:** letters stretch and get bolder as the cursor gets near.
- **Projects**: the featured one opens for details on the home page; all projects live on a separate `/projects` page.
- **Floating header** that highlights the section you are reading.
- **Terminal**: visitors can type `help`, `projects`, `contact`, `sudo hire yash`…
- Experience timeline that fills as you scroll, light/dark toggle, live local time.

Every effect respects "reduce motion" settings.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Make it yours

- **All content** (name, intro, projects, experience, skills, socials, email) lives in `src/data/site.ts`.
- **Resume:** put your PDF at `public/resume.pdf`.
- **Your photo:** `public/me.jpg` (a square crop with your face near the middle works best), set by `photo` in `src/data/site.ts`.
- **Projects:** the first one in the list is featured on the home page. Every project gets its own detail page at `/projects/<name>` (overview, a "What I built" list from `highlights`, features and tech), and `/projects` lists them all with a "Read more" link.
- **Project screenshots (optional):** add an `image` path to a project, e.g. `"/projects/meetai.jpg"` (16:9 works best). Projects without one show no image.
- **Domain:** set `url` in `src/data/site.ts` so SEO and social previews use the right address.

## Where things are

| File | What it does |
| --- | --- |
| `src/app/page.tsx` | Page layout and sections |
| `src/app/globals.css` | All styles and the black/white theme tokens |
| `src/components/Socials.tsx` | Contact icon row and contact list |
| `src/components/RubberText.tsx` | Cursor-reactive name |
| `src/components/Terminal.tsx` | Interactive terminal and its commands |
| `src/components/Cover.tsx` | Generated project cover art |
| `src/components/ProjectList.tsx` | Expandable project list |
| `src/components/Header.tsx` | Navigation, mobile menu, theme toggle |

## Deploy

Push to GitHub and import the repo on [Vercel](https://vercel.com/new). No configuration needed.

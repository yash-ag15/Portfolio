# Portfolio

A black-and-white developer portfolio built with Next.js: one c
entered column with normal-sized text and small interactive details.

- **Your photo, drawn in code characters.** Hover over it (or drag a finger on phones) to see the real photo through a round lens.
- **Contact everywhere:** icon buttons under your name, plus a full list at the bottom (Email, LinkedIn, GitHub, Discord, X, Instagram). Discord copies your username.
- **Your name reacts to the cursor:** letters stretch and get bolder as the cursor gets near.
- **Projects** fill with black on hover, show a small preview that follows the cursor, and open for details.
- **Terminal**: visitors can type `help`, `projects`, `contact`, `sudo hire yash`…
- Inverting cursor, experience timeline that fills as you scroll, light/dark toggle, live local time.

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
- **Your photo:** put it in `public/` (for example `public/me.jpg`) and set `photo: "/me.jpg"` in `src/data/site.ts`. A square photo with your face centred works best.
- **Project screenshots (optional):** add an `image` path to a project, e.g. `"/projects/ledgerly.png"`. It is shown in greyscale.
- **Domain:** set `url` in `src/data/site.ts` so SEO and social previews use the right address.

## Where things are

| File | What it does |
| --- | --- |
| `src/app/page.tsx` | Page layout and sections |
| `src/app/globals.css` | All styles and the black/white theme tokens |
| `src/components/AsciiPortrait.tsx` | Photo drawn in code characters, with a lens that reveals the real photo |
| `src/components/Socials.tsx` | Contact icon row and contact list |
| `src/components/RubberText.tsx` | Cursor-reactive name |
| `src/components/Terminal.tsx` | Interactive terminal and its commands |
| `src/components/Cover.tsx` | Generated project cover art |
| `src/components/ProjectList.tsx` | Expandable project list |
| `src/components/Header.tsx` | Navigation, mobile menu, theme toggle |

## Deploy

Push to GitHub and import the repo on [Vercel](https://vercel.com/new). No configuration needed.

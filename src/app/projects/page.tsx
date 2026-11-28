import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { ProjectArt } from "@/components/ProjectArt";
import { ProjectDetails } from "@/components/ProjectDetails";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Tilt } from "@/components/Tilt";
import { site } from "@/data/site";

const fullName = `${site.name.first} ${site.name.last}`;

export const metadata: Metadata = {
  title: "Projects",
  description: `Projects designed and built by ${fullName}.`,
};

export default function ProjectsPage() {
  return (
    <>
      <Header name={fullName} />
      <ScrollReveal />

      <main className="page projects-page">
        <Link href="/#projects" className="back">
          <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
            <path d="M13 8H3M7 4 3 8l4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
          </svg>
          Back to home
        </Link>

        <header className="page-head">
          <h1>Projects</h1>
          <p>
            Everything I&apos;ve designed and built, newest first. {site.projects.length}{" "}
            {site.projects.length === 1 ? "project" : "projects"} so far.
          </p>
        </header>

        <ol className="cards">
          {site.projects.map((p, i) => (
            <li key={p.name} className="card" data-reveal="">
              <Tilt>
                {p.live ? (
                  <a className="card-media" href={p.live} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true">
                    <ProjectArt project={p} />
                  </a>
                ) : (
                  <div className="card-media">
                    <ProjectArt project={p} />
                  </div>
                )}
              </Tilt>
              <div className="card-head">
                <h2>{p.name}</h2>
                {i === 0 && <span className="card-badge">Featured</span>}
                {p.year && <span className="card-year">{p.year}</span>}
              </div>
              <p className="card-summary">{p.summary}</p>
              <ProjectDetails project={p} />
            </li>
          ))}
        </ol>
      </main>

      <footer className="footer">
        <div className="footer-bottom">
          <p>© {fullName}. Built with Next.js.</p>
          <span />
          <Link href="/">Back to home</Link>
        </div>
      </footer>
    </>
  );
}

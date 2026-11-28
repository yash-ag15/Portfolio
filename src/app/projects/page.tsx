import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { ProjectArt } from "@/components/ProjectArt";
import { ProjectLinks } from "@/components/ProjectLinks";
import { ScrollReveal } from "@/components/ScrollReveal";
import { StackList } from "@/components/StackList";
import { site } from "@/data/site";
import { projectHref } from "@/lib/projects";

const fullName = `${site.name.first} ${site.name.last}`;

export const metadata: Metadata = {
  title: "Projects",
  description: `Projects designed and built by ${fullName}.`,
};

/** All projects, compactly. Each one links to its own detail page ("Read more"). */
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
            Everything I&apos;ve designed and built. {site.projects.length}{" "}
            {site.projects.length === 1 ? "project" : "projects"} so far. Open any one for the full story.
          </p>
        </header>

        <ol className="project-list">
          {site.projects.map((p, i) => {
            const href = projectHref(p);
            return (
              <li key={p.name} className="project-item" data-has-image={!!p.image} data-reveal="">
                {p.image && (
                  <Link className="project-thumb" href={href} tabIndex={-1} aria-hidden="true">
                    <ProjectArt project={p} />
                  </Link>
                )}
                <div className="project-item-body">
                  <div className="card-head">
                    <h2>
                      <Link href={href}>{p.name}</Link>
                    </h2>
                    {i === 0 && <span className="card-badge">Featured</span>}
                    {p.year && <span className="card-year">{p.year}</span>}
                  </div>
                  <p className="card-summary">{p.summary}</p>
                  <StackList items={p.stack} />
                  <ProjectLinks project={p} />
                </div>
              </li>
            );
          })}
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

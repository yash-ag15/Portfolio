import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { ProjectsBrowser } from "@/components/ProjectsBrowser";
import { ScrollReveal } from "@/components/ScrollReveal";
import { site } from "@/data/site";
import { HOME, section } from "@/lib/routes";

const fullName = `${site.name.first} ${site.name.last}`;

export const metadata: Metadata = {
  title: "Projects",
  description: `Projects designed and built by ${fullName}.`,
};

/** All projects, compactly. Each one links to its own detail page ("Read more"). */
export default function ProjectsPage() {
  return (
    <div className="site">
      <Header name={fullName} />
      <ScrollReveal />

      <main className="page projects-page">
        <Link href={section("projects")} className="back">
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

        <ProjectsBrowser projects={site.projects} />
      </main>

      <footer className="footer">
        <div className="footer-bottom">
          <p>© {fullName}. Built with Next.js.</p>
          <span />
          <Link href={HOME}>Back to home</Link>
        </div>
      </footer>
    </div>
  );
}

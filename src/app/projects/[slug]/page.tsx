import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { ProjectArt } from "@/components/ProjectArt";
import { ProjectLinks } from "@/components/ProjectLinks";
import { StackList } from "@/components/StackList";
import { Tilt } from "@/components/Tilt";
import { site } from "@/data/site";
import { findProject, projectHref, slugify } from "@/lib/projects";

const fullName = `${site.name.first} ${site.name.last}`;

export function generateStaticParams() {
  return site.projects.map((p) => ({ slug: slugify(p.name) }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = findProject(slug);
  if (!p) return {};
  return { title: p.name, description: p.summary };
}

/** One project's full write-up: overview, what I built, features, tech and links. */
export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const p = findProject(slug);
  if (!p) notFound();

  const index = site.projects.indexOf(p);
  const next = site.projects[(index + 1) % site.projects.length];

  return (
    <div className="site">
      <Header name={fullName} />

      <main className="page project-page">
        <Link href="/projects" className="back">
          <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
            <path d="M13 8H3M7 4 3 8l4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
          </svg>
          All projects
        </Link>

        <header className="page-head">
          <div className="card-head">
            <h1>{p.name}</h1>
            {index === 0 && <span className="card-badge">Featured</span>}
            {p.year && <span className="card-year">{p.year}</span>}
          </div>
          <p>{p.summary}</p>
          <ProjectLinks project={p} readMore={false} />
        </header>

        {p.image && (
          <div className="project-page-media">
            <Tilt>
              <div className="featured-media">
                <ProjectArt project={p} />
              </div>
            </Tilt>
          </div>
        )}

        <section className="detail" aria-labelledby="overview">
          <h2 id="overview">Overview</h2>
          <p className="project-description">{p.description}</p>
        </section>

        {p.highlights && p.highlights.length > 0 && (
          <section className="detail" aria-labelledby="built">
            <h2 id="built">Highlights</h2>
            <ul className="job-points">
              {p.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </section>
        )}

        <section className="detail" aria-label="Details">
          <dl className="detail-meta">
            <div>
              <dt>Role</dt>
              <dd>{p.role}</dd>
            </div>
            {p.features && p.features.length > 0 && (
              <div>
                <dt>Features</dt>
                <dd>
                  <ul className="tags">
                    {p.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            )}
            {p.stack.length > 0 && (
              <div>
                <dt>Built with</dt>
                <dd>
                  <StackList items={p.stack} />
                </dd>
              </div>
            )}
          </dl>
        </section>

        {next && next !== p && (
          <Link href={projectHref(next)} className="next-project">
            <span className="next-label">Next project</span>
            <span className="next-name">
              {next.name}
              <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </span>
            <span className="next-summary">{next.summary}</span>
          </Link>
        )}
      </main>

      <footer className="footer">
        <div className="footer-bottom">
          <p>© {fullName}. Built with Next.js.</p>
          <span />
          <Link href="/projects">All projects</Link>
        </div>
      </footer>
    </div>
  );
}

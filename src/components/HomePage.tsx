import Image from "next/image";
import Link from "next/link";
import { Achievements } from "@/components/Achievements";
import { CodingProfiles } from "@/components/CodingProfiles";
import { LocalTime } from "@/components/ContactLinks";
import { FeaturedProject } from "@/components/FeaturedProject";
import { FunFact } from "@/components/FunFact";
import { Highlight } from "@/components/Highlight";
import { Header } from "@/components/Header";
import { Loader } from "@/components/Loader";
import { Magnetic } from "@/components/Magnetic";
import { RubberText } from "@/components/RubberText";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SectionIcon, type SectionIconName } from "@/components/SectionIcon";
import { SkillIcon } from "@/components/SkillIcon";
import { Spotlight } from "@/components/Spotlight";
import { ContactPanel, SocialIcons } from "@/components/Socials";
import { SectionLink, SectionScroll } from "@/components/SectionLink";
import { Terminal } from "@/components/Terminal";
import { Tilt } from "@/components/Tilt";
import { Timeline } from "@/components/Timeline";
import { site } from "@/data/site";
import { initials } from "@/lib/initials";
import type { SectionId } from "@/lib/routes";

const fullName = `${site.name.first} ${site.name.last}`;
const NAME_BASE = { wdth: 100, wght: 650 };
const NAME_PEAK = { wdth: 150, wght: 900 };

// Where each skill was used, for the hover tooltip on the skill list.
const skillUsage = new Map<string, string[]>();
const addUsage = (skill: string, where: string) =>
  skillUsage.set(skill, [...new Set([...(skillUsage.get(skill) ?? []), where])]);
site.projects.forEach((p) => p.stack.forEach((s) => addUsage(s, p.name)));
site.experience.forEach((j) => (j.stack ?? []).forEach((s) => addUsage(s, j.company.replace(/\s+(Pvt\.?\s*)?Ltd\.?$/i, ""))));

function Section({
  id,
  title,
  icon,
  meta,
  children,
}: {
  id: string;
  title: string;
  icon: SectionIconName;
  meta?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`} data-reveal="">
      <div className="section-head">
        <SectionIcon name={icon} />
        <h2 id={`${id}-title`}>{title}</h2>
        {meta && <span className="section-meta">{meta}</span>}
      </div>
      {children}
    </section>
  );
}

/** The one-page portfolio. Rendered at "/" and at each section URL, e.g. /about. */
export function HomePage({ section }: { section?: SectionId }) {
  return (
    <div className="site">
      <Loader />
      <SectionLink to="about" className="skip-link">
        Skip to content
      </SectionLink>
      <Header name={fullName} />
      <ScrollReveal />
      <SectionScroll section={section} />

      <main id="top" className="page">
        <section className="intro" aria-label="Introduction">
          <Spotlight />
          <div className="intro-top">
            <div className="portrait-wrap">
              <Tilt max={6}>
                <Image className="portrait" src={site.photo} alt={`Portrait of ${fullName}`} width={440} height={440} priority />
              </Tilt>
              <svg className="badge" viewBox="0 0 100 100" aria-hidden="true">
                <defs>
                  <path id="badge-ring" d="M50 50m-37 0a37 37 0 1 1 74 0a37 37 0 1 1-74 0" />
                </defs>
                <circle cx="50" cy="50" r="49" className="badge-bg" />
                <g className="badge-spin">
                  <text>
                    <textPath href="#badge-ring" textLength="230">
                      open to work ✦ open to work ✦
                    </textPath>
                  </text>
                </g>
                <circle cx="50" cy="50" r="7" className="badge-dot" />
              </svg>
            </div>

            <div className="intro-id">
              <RubberText as="h1" lines={[fullName]} className="name" base={NAME_BASE} peak={NAME_PEAK} radius={150} />
              <p className="role">
                {site.role} in {site.location}
              </p>
              <p className="status">
                <span className="status-dot" aria-hidden="true" />
                {site.status}
              </p>
              <SocialIcons email={site.email} socials={site.socials} />
            </div>
          </div>

          <p className="intro-text">
            <Highlight text={site.intro} />
          </p>

          <div className="actions">
            <Magnetic>
              <SectionLink to="contact" className="button button-solid">
                Get in touch
              </SectionLink>
            </Magnetic>
            <Magnetic>
              <a className="button" href={site.resume} download>
                Download resume
              </a>
            </Magnetic>
          </div>
        </section>

        <Section id="about" title="About" icon="about">
          <div className="prose">
            {site.about.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <dl className="facts">
            {site.facts.map((f) =>
              "topics" in f && f.topics ? (
                <FunFact key={f.label} label={f.label} value={f.value} topics={[...f.topics]} />
              ) : (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ),
            )}
          </dl>
        </Section>

        <Section
          id="projects"
          title="Projects"
          icon="projects"
          meta={
            site.projects.length > 1 && (
              <Link href="/projects" className="section-link">
                See more projects
                <span className="section-link-count">{site.projects.length - 1}</span>
                <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </Link>
            )
          }
        >
          <FeaturedProject projects={site.projects} />
        </Section>

        <Section id="experience" title="Experience" icon="experience">
          <Timeline jobs={site.experience} />
        </Section>

        <Section id="achievements" title="Achievements" icon="achievements">
          <Achievements items={site.achievements} />
          <CodingProfiles profiles={site.codingProfiles} />
        </Section>

        <Section id="education" title="Education" icon="education">
          <ul className="edu-list">
            {site.education.map((e) => (
              <li key={e.school} className="edu-card">
                {e.logo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img className="org-logo" src={e.logo} alt={`${e.short || e.school} logo`} />
                ) : (
                  <span className="org-badge" aria-hidden="true">
                    {e.short ? e.short.slice(0, 2) : initials(e.school)}
                  </span>
                )}
                <div className="edu-id">
                  <h3>{e.school}</h3>
                  <p>
                    {e.degree}
                    {e.grade && <span className="edu-grade">{e.grade}</span>}
                  </p>
                </div>
                <p className="edu-meta">
                  <span>{e.dates}</span>
                  <span>{e.location}</span>
                </p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="skills" title="Skills" icon="skills" meta="Hover a skill to see where I used it">
          <div className="skills">
            {site.stack.map((g) => (
              <div key={g.group} className="skill-group">
                <h3>
                  {g.group}
                  <span>{g.items.length}</span>
                </h3>
                <ul className="chips">
                  {g.items.map((item) => {
                    const used = skillUsage.get(item);
                    return (
                      <li
                        key={item}
                        tabIndex={used ? 0 : undefined}
                        data-tip={used ? `Used in ${used.join(", ")}` : undefined}
                        aria-label={used ? `${item}, used in ${used.join(", ")}` : undefined}
                      >
                        <SkillIcon name={item} />
                        {item}
                        {used && <span className="chip-dot" aria-hidden="true" />}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section id="terminal" title="Terminal" icon="terminal" meta="Type 'help' to start">
          <Terminal site={site} user={site.name.first} />
        </Section>

        <Section id="contact" title="Contact" icon="contact">
          <ContactPanel
            email={site.email}
            socials={site.socials}
            status={site.status}
            timezone={site.timezone}
            location={site.location}
            resume={site.resume}
          />
        </Section>
      </main>

      <footer className="footer">
        <div className="footer-top">
          <div className="footer-id">
            <p className="footer-name">{fullName}</p>
            <p className="footer-line">
              {site.role} building backend and AI products. Based in {site.location}.
            </p>
          </div>
          <SocialIcons email={site.email} socials={site.socials} />
        </div>
        <div className="footer-bottom">
          <p>© {fullName}. Built with Next.js.</p>
          <p className="footer-time">
            <LocalTime timezone={site.timezone} /> IST
          </p>
          <SectionLink to={null}>Back to top</SectionLink>
        </div>
      </footer>
    </div>
  );
}

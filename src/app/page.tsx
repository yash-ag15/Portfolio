import Image from "next/image";
import { LocalTime } from "@/components/ContactLinks";
import { Header } from "@/components/Header";
import { Magnetic } from "@/components/Magnetic";
import { ProjectList } from "@/components/ProjectList";
import { RubberText } from "@/components/RubberText";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SkillIcon } from "@/components/SkillIcon";
import { ContactList, SocialIcons } from "@/components/Socials";
import { Terminal } from "@/components/Terminal";
import { Timeline } from "@/components/Timeline";
import { site } from "@/data/site";

const fullName = `${site.name.first} ${site.name.last}`;
const NAME_BASE = { wdth: 100, wght: 650 };
const NAME_PEAK = { wdth: 150, wght: 900 };

function Section({
  id,
  title,
  meta,
  children,
}: {
  id: string;
  title: string;
  meta?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`} data-reveal="">
      <div className="section-head">
        <h2 id={`${id}-title`}>{title}</h2>
        {meta && <span className="section-meta">{meta}</span>}
      </div>
      {children}
    </section>
  );
}

export default function Home() {
  return (
    <>
      <a href="#about" className="skip-link">
        Skip to content
      </a>
      <Header name={fullName} />
      <ScrollReveal />

      <main id="top" className="page">
        <section className="intro" aria-label="Introduction">
          <div className="intro-top">
            <Image className="portrait" src={site.photo} alt={`Portrait of ${fullName}`} width={440} height={440} priority />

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

          <p className="intro-text">{site.intro}</p>

          <div className="actions">
            <Magnetic>
              <a className="button button-solid" href="#contact">
                Get in touch
              </a>
            </Magnetic>
            <Magnetic>
              <a className="button" href={site.resume} download>
                Download resume
              </a>
            </Magnetic>
          </div>
        </section>

        <Section id="about" title="About">
          <div className="prose">
            {site.about.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <dl className="facts">
            {site.facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="work" title="Work" meta={`${site.projects.length} projects`}>
          <ProjectList projects={site.projects} />
        </Section>

        <Section id="experience" title="Experience">
          <Timeline jobs={site.experience} />
        </Section>

        <Section id="skills" title="Skills">
          <div className="skills">
            {site.stack.map((g) => (
              <div key={g.group} className="skill-group">
                <h3>{g.group}</h3>
                <ul className="chips">
                  {g.items.map((item) => (
                    <li key={item}>
                      <SkillIcon name={item} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section id="terminal" title="Terminal" meta="Type 'help' to start">
          <Terminal site={site} user={site.name.first} />
        </Section>

        <Section id="contact" title="Contact">
          <p className="contact-lead">
            Have a role, a project, or just a question? My inbox is open, and I usually reply within a day.
          </p>
          <ContactList email={site.email} socials={site.socials} />
        </Section>
      </main>

      <footer className="footer">
        <p>© {fullName}</p>
        <p>
          {site.location}, <LocalTime timezone={site.timezone} />
        </p>
        <a href="#top">Back to top</a>
      </footer>
    </>
  );
}

import { AutoEnter } from "@/components/AutoEnter";
import { RubberText } from "@/components/RubberText";
import { Sea } from "@/components/Sea";
import { SocialIcons } from "@/components/Socials";
import { Spotlight } from "@/components/Spotlight";
import { site } from "@/data/site";
import { HOME } from "@/lib/routes";

const NAME_BASE = { wdth: 100, wght: 800 };
const NAME_PEAK = { wdth: 125, wght: 900 };

/**
 * The landing page: a full black screen with the name in giant letters.
 * After a few seconds it opens the portfolio on its own (a click or key press skips the wait).
 */
export default function Landing() {
  return (
    <main className="landing">
      <Spotlight />
      <Sea />

      <header className="landing-top">
        <p className="landing-mark">YA</p>
        <p className="landing-role">
          {site.role}
          <span>{site.location}</span>
        </p>
        <p className="landing-status">
          <span className="status-dot" aria-hidden="true" />
          {site.status}
        </p>
      </header>

      <div className="landing-center">
        <div className="landing-name-wrap" data-has-image={!!site.heroImage}>
          {site.nameBackdrop && (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="landing-backdrop" src={site.nameBackdrop} alt="" />
          )}
          <RubberText
            as="h1"
            lines={[site.name.first, site.name.last]}
            className="landing-name"
            base={NAME_BASE}
            peak={NAME_PEAK}
            radius={280}
          />
          {site.heroImage && (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="landing-figure" src={site.heroImage} alt="" />
          )}
        </div>
        <p className="landing-tagline">{site.tagline}</p>

        <AutoEnter href={HOME} />
      </div>

      <footer className="landing-bottom">
        <div className="landing-links">
          <SocialIcons email={site.email} socials={site.socials} />
          <a className="landing-resume" href={site.resume} download>
            Resume
          </a>
        </div>
      </footer>
    </main>
  );
}

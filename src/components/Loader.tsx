"use client";

import { useEffect, useState } from "react";
import { site } from "@/data/site";
import { RubberText } from "./RubberText";
import { Sea } from "./Sea";
import { SocialIcons } from "./Socials";
import { Spotlight } from "./Spotlight";

const NAME_BASE = { wdth: 100, wght: 800 };
const NAME_PEAK = { wdth: 125, wght: 900 };
const DELAY = 3000; // how long the intro shows before it lifts (ms)
const EXIT = 900; // length of the wipe-up animation (ms)

// Module state lives for the whole visit but resets on reload, so the intro plays
// on every page load, but not when coming back from /projects inside the site.
let played = false;

/**
 * Show the intro only on a fresh visit or a reload of the home page itself.
 * If this browser tab first loaded another page (e.g. a project) and then
 * navigated here inside the site, skip it.
 */
function initialState(): "show" | "gone" {
  if (played) return "gone";
  if (typeof window === "undefined") return "show";
  const entry = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
  const loadedAt = entry ? new URL(entry.name).pathname : location.pathname;
  return loadedAt === "/" ? "show" : "gone";
}

/**
 * The black intro screen, shown over the portfolio on page load. After a few
 * seconds (or on any click / key press) it wipes upwards to reveal the portfolio.
 */
export function Loader() {
  const [state, setState] = useState<"show" | "leaving" | "gone">(initialState);

  useEffect(() => {
    if (state === "gone") return;
    played = true;
    // The head script marked this load as "came back" (Back button or a link
    // from another page here): remove the intro without playing it.
    if (document.documentElement.dataset.intro === "skip") {
      const t = window.setTimeout(() => setState("gone"), 0);
      return () => clearTimeout(t);
    }
    window.scrollTo(0, 0);
    document.documentElement.style.overflow = "hidden";

    let exitTimer = 0;
    const leave = () => {
      setState((s) => (s === "show" ? "leaving" : s));
      clearTimeout(exitTimer);
      exitTimer = window.setTimeout(() => setState("gone"), EXIT);
    };
    const timer = window.setTimeout(leave, DELAY);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Tab" || e.metaKey || e.ctrlKey || e.altKey) return;
      leave();
    };
    const onPointer = (e: PointerEvent) => {
      if ((e.target as HTMLElement | null)?.closest("a, button")) return;
      leave();
    };
    // Back button restoring this page from the browser's cache: never replay the intro.
    const onShow = (e: PageTransitionEvent) => {
      if (e.persisted) {
        clearTimeout(timer);
        setState("gone");
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    window.addEventListener("pageshow", onShow);
    return () => {
      window.removeEventListener("pageshow", onShow);
      clearTimeout(timer);
      clearTimeout(exitTimer);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
    // Run once per mount; "leaving" must not restart the timers.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (state === "gone") document.documentElement.style.overflow = "";
  }, [state]);

  if (state === "gone") return null;

  return (
    <div className="landing loader" data-state={state} aria-label="Intro" role="presentation">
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
            as="p"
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

        <div className="auto-enter" aria-hidden="true">
          <span className="auto-enter-bar" style={{ animationDuration: `${DELAY}ms` }} />
        </div>
      </div>

      <footer className="landing-bottom">
        <div className="landing-links">
          <SocialIcons email={site.email} socials={site.socials} />
          <a className="landing-resume" href={site.resume} download>
            Resume
          </a>
        </div>
      </footer>
    </div>
  );
}

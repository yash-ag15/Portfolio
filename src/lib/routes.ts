/** Where the portfolio lives. The black intro plays over it as a loader on page load. */
export const HOME = "/";

/**
 * Home-page sections that have their own URL, e.g. /about. Each one renders the
 * same one-page portfolio and scrolls to that section. Projects isn't here:
 * /projects is its own page.
 */
export const SECTION_IDS = ["about", "experience", "achievements", "education", "skills", "terminal", "contact"] as const;
export type SectionId = (typeof SECTION_IDS)[number];

export const isSection = (id: string): id is SectionId => (SECTION_IDS as readonly string[]).includes(id);

/** URL of a section, e.g. sectionHref("about") → "/about". */
export const sectionHref = (id: SectionId | null) => (id ? `/${id}` : HOME);

/** "/" and every section URL show the home page. */
export const isHomePath = (path: string) => path === HOME || isSection(path.slice(1));

/** Scrolls to a section, or to the top for null. Smoothness comes from the CSS. */
export function scrollToSection(id: SectionId | null, behavior?: ScrollBehavior) {
  if (!id) window.scrollTo({ top: 0, behavior });
  else document.getElementById(id)?.scrollIntoView({ behavior });
}

/** On the home page: scroll to a section and show its URL, without reloading. */
export function jumpToSection(id: SectionId | null) {
  scrollToSection(id);
  const url = sectionHref(id);
  if (window.location.pathname !== url) window.history.pushState(null, "", url);
}

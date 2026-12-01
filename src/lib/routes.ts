/** Where the portfolio lives. The black intro plays over it as a loader on page load. */
export const HOME = "/";

/**
 * Sections of the home page. They have no URL of their own: on the home page a
 * link scrolls to them and the address stays "/". Only Projects has its own
 * page, at /projects.
 */
export const SECTION_IDS = ["about", "projects", "experience", "achievements", "education", "skills", "terminal", "contact"] as const;
export type SectionId = (typeof SECTION_IDS)[number];

export const isSection = (id: string | null): id is SectionId => !!id && (SECTION_IDS as readonly string[]).includes(id);

/** Scrolls to a section, or to the top for null. Smoothness comes from the CSS. */
export function scrollToSection(id: SectionId | null, behavior?: ScrollBehavior) {
  if (!id) window.scrollTo({ top: 0, behavior });
  else document.getElementById(id)?.scrollIntoView({ behavior });
}

// Coming from another page (e.g. /projects), the section to scroll to is handed
// to the home page here rather than in the URL.
const PENDING = "scroll-to-section";

/** Remember a section for the home page to scroll to once it opens. */
export function queueSection(id: SectionId | null) {
  try {
    if (id) sessionStorage.setItem(PENDING, id);
    else sessionStorage.removeItem(PENDING);
  } catch {
    /* storage blocked: the home page just opens at the top */
  }
}

/** The section queued by queueSection, cleared once read. */
export function takeQueuedSection(): SectionId | null {
  try {
    const id = sessionStorage.getItem(PENDING);
    sessionStorage.removeItem(PENDING);
    return isSection(id) ? id : null;
  } catch {
    return null;
  }
}

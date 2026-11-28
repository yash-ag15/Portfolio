import { site, type Project } from "@/data/site";

/** "College Resume Builder" → "college-resume-builder" */
export const slugify = (name: string) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** URL of a project's detail page. */
export const projectHref = (p: Project) => `/projects/${slugify(p.name)}`;

export const findProject = (slug: string) => site.projects.find((p) => slugify(p.name) === slug);

import type { Project } from "@/data/site";
import { Cover } from "./Cover";

/** A project's screenshot, or generated cover art when it has none. */
export function ProjectArt({ project }: { project: Project }) {
  if (project.image) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img className="cover" src={project.image} alt={`Screenshot of ${project.name}`} loading="lazy" />;
  }
  return <Cover pattern={project.pattern} label={project.name} />;
}

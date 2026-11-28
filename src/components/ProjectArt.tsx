import type { Project } from "@/data/site";

/** A project's screenshot. Projects without one get no image at all. */
export function ProjectArt({ project }: { project: Project }) {
  if (!project.image) return null;
  // eslint-disable-next-line @next/next/no-img-element
  return <img className="cover" src={project.image} alt={`Screenshot of ${project.name}`} loading="lazy" />;
}

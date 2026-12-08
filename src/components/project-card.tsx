import Link from "next/link";
import { type Project, projectPath } from "@/content/projects";

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className="project-card flex flex-col">
      <div className="project-number" aria-hidden="true">0{index + 1}</div>
      <h3>{project.title}</h3>
      <p className="mt-4 text-muted">{project.summary}</p>
      <ul className="tags mt-6" aria-label="Project topics">
        {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
      </ul>
      <div className="mt-auto flex flex-wrap gap-x-6 gap-y-2 pt-6">
        {project.sections && (
          <Link className="text-link" href={projectPath(project)}>
            Read case study <span aria-hidden="true">↗</span>
          </Link>
        )}
        {project.demo && <a className="text-link" href={project.demo}>Live demo <span aria-hidden="true">↗</span><span className="sr-only"> — {project.title}</span></a>}
      </div>
    </article>
  );
}

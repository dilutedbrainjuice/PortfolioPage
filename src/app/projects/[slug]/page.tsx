import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/content/projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.filter((project) => project.sections).map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((project) => project.slug === slug && project.sections);
  if (!project) notFound();
  return {
    title: project.title,
    description: project.summary,
    openGraph: { title: project.title, description: project.summary, type: "article" },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((project) => project.slug === slug && project.sections);
  if (!project) notFound();
  return (
    <article className="page-container case-study">
      <Link className="text-link" href="/#work"><span aria-hidden="true">←</span> All personal projects</Link>
      <header className="case-header">
        <p className="eyebrow">Personal projects / 01</p>
        <h1>{project.title}</h1>
        <p className="case-summary">{project.summary}</p>
        <ul className="tags mt-6" aria-label="Project topics">{project.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
        {project.demo && <a className="button mt-8" href={project.demo}>Explore live demo <span aria-hidden="true">↗</span></a>}
      </header>
      <div className="case-body">
        {project.sections?.map((section, index) => (
          <section className="case-section" key={section.title}>
            <p className="eyebrow" aria-hidden="true">0{index + 1}</p>
            <div><h2>{section.title}</h2><p>{section.body}</p></div>
          </section>
        ))}
      </div>
      <div className="case-end"><Link className="text-link" href="/#work">Back to personal projects <span aria-hidden="true">↗</span></Link></div>
    </article>
  );
}

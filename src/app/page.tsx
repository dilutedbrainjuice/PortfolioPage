import ProjectCard from "@/components/project-card";
import { experience } from "@/content/experience";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

export default function Home() {
  return (
    <>
      <section className="page-container hero" aria-labelledby="intro-heading">
        <div>
          <p className="eyebrow">{site.name} / {site.role}</p>
          <h1 id="intro-heading" className="static-heading">{site.areas.map((area) => <span key={area}>{area}</span>)}</h1>
          <p className="hero-intro">{site.introduction}</p>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <a className="text-link" href={site.links[0].href}>GitHub <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <div className="portrait-placeholder" role="note" aria-label="Local preview: owner-approved portrait pending">
          <span className="portrait-frame" aria-hidden="true" />
          <p>Portrait space</p>
          <span>Owner-approved photo pending</span>
        </div>
      </section>

      <section className="page-container section" id="experience" aria-labelledby="experience-heading">
        <div className="section-heading">
          <div><p className="eyebrow" aria-hidden="true">01</p><h2 id="experience-heading">Working experience</h2></div>
        </div>
        <div className="experience-list">
          {experience.map((job) => (
            <article className="experience-entry" key={job.company}>
              <div>
                <h3>{job.company}</h3>
                <p className="mt-2 text-muted">{job.dates}</p>
                <p className="text-sm text-muted">{job.location}</p>
              </div>
              <div>
                <p className="font-semibold">{job.role}</p>
                <ul className="mt-4 list-disc space-y-3 pl-5 text-muted">
                  {job.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="page-container section" id="work" aria-labelledby="work-heading">
        <div className="section-heading">
          <div><p className="eyebrow" aria-hidden="true">02</p><h2 id="work-heading">Personal projects</h2></div>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}
        </div>
      </section>

      <section className="page-container contact section" id="contact" aria-labelledby="contact-heading">
        <h2 id="contact-heading">Contact information</h2>
        <div className="flex flex-wrap gap-7">
          {site.links.map((link) => <a className="text-link" key={link.label} href={link.href}>{link.label} <span aria-hidden="true">↗</span></a>)}
        </div>
      </section>
    </>
  );
}

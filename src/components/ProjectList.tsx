import { projects, type Project } from "@/data/projects";
import { asset } from "@/lib/asset";

import { ArrowLink } from "./ArrowLink";
import { DemoPlayer } from "./DemoPlayer";
import { TechList } from "./TechList";

function ProjectEntry({ project }: { project: Project }) {
  const titleId = `${project.slug}-titulo`;

  return (
    <article
      id={project.slug}
      aria-labelledby={titleId}
      className="grid gap-y-8 border-t border-navy-600/70 py-12 lg:grid-cols-12 lg:gap-x-12 lg:py-16"
    >
      <header className="lg:sticky lg:top-8 lg:col-span-4 lg:self-start">
        <h3
          id={titleId}
          className="font-display text-2xl leading-[1.12] font-bold sm:text-3xl sm:leading-[1.1]"
        >
          {project.name}
        </h3>
        <p className="mt-3 flex flex-wrap gap-x-3 text-fog">
          <span className="text-signal-300 tabular-nums">{project.year}</span>{" "}
          <span>{project.kind}</span>
        </p>
        {project.links.length > 0 && (
          <ul className="mt-6 grid gap-2">
            {project.links.map((link) => (
              <li key={link.href}>
                <ArrowLink href={link.href}>{link.label}</ArrowLink>
              </li>
            ))}
          </ul>
        )}
        {project.note && (
          <p className="mt-6 max-w-[30ch] text-sm text-haze">{project.note}</p>
        )}
      </header>

      <div className="grid gap-8 lg:col-span-8">
        {project.image && (
          <DemoPlayer
            image={project.image}
            alt={project.imageAlt ?? ""}
            video={project.demo ? asset(project.demo) : undefined}
            label={project.demoLabel}
          />
        )}

        {project.highlights && (
          <dl className="grid border-b border-navy-600/70 sm:grid-cols-3">
            {project.highlights.map((item) => (
              <div
                key={item.title}
                className="border-t border-navy-600/70 py-5 sm:pr-8"
              >
                <dt className="font-display text-lg font-bold">{item.title}</dt>
                <dd className="mt-2 text-fog">{item.text}</dd>
              </div>
            ))}
          </dl>
        )}

        <div className="grid max-w-[66ch] gap-4 text-base/7 text-fog sm:text-lg/8">
          {project.summary.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <TechList items={project.stack} />
      </div>
    </article>
  );
}

export function ProjectList() {
  return (
    <section
      id="proyectos"
      aria-labelledby="proyectos-titulo"
      className="wrap pt-20 pb-8 lg:pt-28 lg:pb-12"
    >
      <h2 id="proyectos-titulo" className="mb-12 title-dot lg:mb-16">
        Más proyectos
      </h2>
      {projects.map((project) => (
        <ProjectEntry key={project.slug} project={project} />
      ))}
    </section>
  );
}

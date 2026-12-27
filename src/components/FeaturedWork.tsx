import { work } from "@/content/home";
import { projects } from "@/content/projects";
import { ProjectCard } from "./ProjectCard";
import { Eyebrow, TextLink } from "./ui";

export function FeaturedWork() {
  return (
    <section className="section-y bg-navy">
      <div className="shell">
        <div className="rise flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
          <div>
            <Eyebrow>{work.eyebrow}</Eyebrow>
            <h2 className="mt-6 text-h2 font-semibold">{work.heading}</h2>
            <p className="mt-5 text-lg text-muted">{work.body}</p>
          </div>
          <TextLink href="/work" arrow="up">View all work</TextLink>
        </div>
        <ul className="mt-14 grid gap-6 lg:grid-cols-2 lg:gap-8">
          {projects.filter((p) => p.featured).map((project) => <li key={project.slug} className="rise"><ProjectCard project={project} /></li>)}
        </ul>
      </div>
    </section>
  );
}

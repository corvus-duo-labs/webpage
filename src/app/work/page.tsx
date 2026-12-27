import type { Metadata } from "next";
import { ContactCTA } from "@/components/ContactCTA";
import { ProjectCard } from "@/components/ProjectCard";
import { PageHeader, TextLink } from "@/components/ui";
import { hasProjects, projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Work",
  description: "Projects built by Corvus Duo Labs, each labelled as client work, an independent project, an internal product or an experiment.",
  alternates: { canonical: "/work" },
  ...(!hasProjects && { robots: { index: false } }),
};

export default function WorkPage() {
  return (
    <>
      <PageHeader eyebrow="Work" title="A few things, described properly.">
        <p>We would rather show a small number of real projects in detail than a long list of thin ones. Each is labelled by type, so you know whether it was built for a client or for ourselves.</p>
      </PageHeader>
      {hasProjects ? (
        <ul className="shell grid gap-6 pb-32 lg:grid-cols-2 lg:gap-8">
          {projects.map((project) => <li key={project.slug} className="rise"><ProjectCard project={project} showKind level="h2" /></li>)}
        </ul>
      ) : (
        <div className="shell pb-32">
          <div className="border-t border-line pt-12">
            <h2 className="text-h3 font-semibold">Our first projects are on the way.</h2>
            <p className="mt-4 max-w-[48ch] text-lg text-muted">We will add them when we can describe them properly. Until then, see what we offer and how we work.</p>
            <div className="mt-6"><TextLink href="/services">See our services</TextLink></div>
          </div>
        </div>
      )}
      <ContactCTA />
    </>
  );
}

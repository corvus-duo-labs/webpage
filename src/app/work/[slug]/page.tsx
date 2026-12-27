import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { ContactCTA } from "@/components/ContactCTA";
import { Text } from "@/components/Text";
import { Eyebrow, TextLink } from "@/components/ui";
import { hasProjects, projects } from "@/content/projects";

export const dynamicParams = false;
// A static export needs at least one path, so an empty list builds one not-found page.
export const generateStaticParams = () => (hasProjects ? projects.map(({ slug }) => ({ slug })) : [{ slug: "none" }]);

const find = async (params: Promise<{ slug: string }>) => {
  const { slug } = await params;
  return projects.find((p) => p.slug === slug) ?? notFound();
};

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const project = await find(params);
  return { title: project.name, description: project.summary, alternates: { canonical: `/work/${project.slug}` } };
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const project = await find(params);
  return (
    <>
      <article>
        <header className="relative overflow-hidden border-b border-line">
          <Image src={project.image} alt="" preload sizes="(min-width: 1024px) 55vw, 100vw" className="fade-left absolute top-0 right-0 h-full w-full object-cover opacity-40 lg:w-[55%] lg:opacity-100" />
          <div className="shell relative pt-20 pb-24 lg:pt-32 lg:pb-36">
            <Eyebrow>{project.category}</Eyebrow>
            <h1 className="mt-7 max-w-[14ch] text-h1 font-bold">{project.name}</h1>
            <p className="mt-7 max-w-[42ch] text-lg text-muted">{project.summary}</p>
            <p className="mt-7"><Text>{project.kind}</Text></p>
          </div>
        </header>
        <div className="shell py-20 lg:py-28">
          <Block title="Problem"><Text>{project.problem}</Text></Block>
          <Block title="Context"><Text>{project.context}</Text></Block>
          <Block title="Technical approach"><Text>{project.approach}</Text></Block>
          <Block title="Architecture and technologies"><Text>{project.architecture}</Text></Block>
          <Block title="Deliverables"><List items={project.deliverables} /></Block>
          {project.outcomes && <Block title="Outcomes"><List items={project.outcomes} /></Block>}
          {project.links && (
            <Block title="Links">
              <ul className="space-y-2">{project.links.map(({ label, href }) => <li key={href}><a href={href} rel="noopener" className="text-white underline underline-offset-4 hover:text-bright">{label}</a></li>)}</ul>
            </Block>
          )}
          <div className="mt-12"><TextLink href="/work">All work</TextLink></div>
        </div>
      </article>
      <ContactCTA />
    </>
  );
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-4 border-b border-line py-10 first:pt-0 lg:grid-cols-[4fr_8fr] lg:gap-20">
      <h2 className="text-h3 font-semibold">{title}</h2>
      <div className="max-w-[64ch] text-lg text-muted">{children}</div>
    </section>
  );
}

const List = ({ items }: { items: string[] }) => (
  <ul className="space-y-3">{items.map((item) => <li key={item}><Text>{item}</Text></li>)}</ul>
);

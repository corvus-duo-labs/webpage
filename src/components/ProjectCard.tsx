import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects";
import { ArrowIcon } from "./ui";
import { Text } from "./Text";

export function ProjectCard({ project, showKind = false, level = "h3" }: { project: Project; showKind?: boolean; level?: "h2" | "h3" }) {
  const Heading = level;
  return (
    <Link href={`/work/${project.slug}`} className="group relative flex min-h-[400px] flex-col overflow-hidden rounded-md border border-line bg-[#02060d] p-7 transition-colors duration-200 hover:border-electric/70 sm:p-9">
      <Image src={project.image} alt="" sizes="(min-width: 1024px) 34vw, 70vw" className="fade-left absolute top-0 right-0 h-full w-[68%] object-cover object-[50%_0%] transition-transform duration-700 group-hover:scale-[1.04]" />
      <span aria-hidden className="absolute inset-0 bg-linear-to-t from-midnight/90 via-midnight/15 via-55% to-transparent" />
      <span className="relative font-mono text-label tracking-[0.06em] text-bright uppercase">{"// "}{project.category}</span>
      <span className="relative mt-auto flex items-end justify-between gap-8 pt-32">
        <span>
          <Heading className="max-w-[16ch] text-h3 font-semibold">{project.name}</Heading>
          <span className="mt-4 block max-w-[40ch] text-muted">{project.summary}</span>
          {showKind && <span className="mt-5 block text-sm text-muted"><Text>{project.kind}</Text></span>}
          {project.tags && <span className="mt-5 block font-mono text-label text-steel">{project.tags.join(" · ")}</span>}
        </span>
        <ArrowIcon arrow="up" className="size-6! text-white group-hover:text-bright" />
      </span>
    </Link>
  );
}

import type { StaticImageData } from "next/image";

export type ProjectKind =
  | "Client work"
  | "Independent project"
  | "Internal product"
  | "Technical experiment"
  | "Open source";

export type Project = {
  slug: string;
  name: string;
  category: string;
  kind: ProjectKind;
  summary: string;
  image: StaticImageData;
  featured: boolean;
  tags?: string[];
  problem: string;
  context: string;
  approach: string;
  architecture: string;
  deliverables: string[];
  /** Leave out unless the result was measured and can be shown. */
  outcomes?: string[];
  links?: { label: string; href: string }[];
  draft?: boolean;
};

// Add the first project here and the Work link, the homepage section and the
// project's own page all appear. Images for two are ready in src/images:
// project-iam.webp and project-stackerup.webp.
export const projects: Project[] = [];

export const hasProjects = projects.length > 0;

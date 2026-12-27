import { todo } from "./placeholders";

export type Service = {
  slug: string;
  icon: "layers" | "box" | "zap" | "network";
  name: string;
  summary: string;
  problem: string;
  audience: string;
  delivers: string[];
  methods: string;
  technologies: string;
  stages: string;
  /** true until a founder confirms the detail below is what they really offer */
  draft?: boolean;
};

export const services: Service[] = [
  {
    draft: true,
    slug: "software-engineering",
    icon: "layers",
    name: "Software Engineering",
    summary: "Build, modernize and scale robust, maintainable software systems.",
    problem: "Software that has become slow to change, hard to trust or impossible to extend without breaking something else.",
    audience: "Teams with an existing system that is holding them back, or a new system that has to be right the first time.",
    delivers: ["Working, tested software in your repository", "Architecture and design documentation", "Automated tests and a repeatable build", "Deployment and handover notes"],
    methods: "Code review on every change, incremental delivery, and refactoring in small steps that can be reversed.",
    technologies: todo("CONFIRMED TECHNOLOGIES: SOFTWARE ENGINEERING"),
    stages: "Assessment, design, build in increments, release, handover.",
  },
  {
    draft: true,
    slug: "product-development",
    icon: "box",
    name: "Product Development",
    summary: "Turn ideas into useful, scalable digital products.",
    problem: "An idea with real potential, but no clear path from concept to something people can use.",
    audience: "Founders and product owners who need a first version, or a second one built on firmer ground.",
    delivers: ["A scoped first release", "Clickable prototype or proof of concept", "Production-ready application", "A prioritised list of what to build next"],
    methods: "Prototype early, cut scope to what proves the idea, and learn from real use before building more.",
    technologies: todo("CONFIRMED TECHNOLOGIES: PRODUCT DEVELOPMENT"),
    stages: "Problem definition, prototype, first release, iteration.",
  },
  {
    draft: true,
    slug: "ai-automation",
    icon: "zap",
    name: "AI & Automation",
    summary: "Apply intelligent automation to solve practical business problems.",
    problem: "Skilled people spending hours on repetitive work that follows rules a system could apply.",
    audience: "Operations and engineering teams with a specific, repeated task they want to reduce or remove.",
    delivers: ["An assessment of what is worth automating", "Working automation connected to your tools", "Checks and human review where mistakes are costly", "Documentation of how it behaves and where it stops"],
    methods: "Start with the simplest approach that works. Use AI where it earns its place and plain rules where it does not.",
    technologies: todo("CONFIRMED TECHNOLOGIES: AI AND AUTOMATION"),
    stages: "Task analysis, small trial, measured comparison, rollout.",
  },
  {
    draft: true,
    slug: "enterprise-solutions",
    icon: "network",
    name: "Enterprise Solutions",
    summary: "Design and implement solutions for complex, real-world environments.",
    problem: "Systems that need to work together but were never designed to, under real security and operational constraints.",
    audience: "Organisations with several business systems, established processes and little room for disruption.",
    delivers: ["Integration design and data-flow diagrams", "Connectors and integration services", "A rollout and rollback plan", "Operational documentation for your team"],
    methods: "Map the current environment first, agree failure behaviour up front, and release in stages alongside what already runs.",
    technologies: todo("CONFIRMED TECHNOLOGIES: ENTERPRISE SOLUTIONS"),
    stages: "Environment review, integration design, staged build, cutover, support.",
  },
];

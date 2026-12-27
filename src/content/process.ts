export type Stage = { name: string; short: string; detail: string };

// The homepage shows the first four stages; Services shows all five.
export const stages: Stage[] = [
  { name: "Discover", short: "Understand the problem deeply.",
    detail: "Understand the business problem, goals, constraints and existing systems." },
  { name: "Design", short: "Shape the right solution.",
    detail: "Define scope, architecture, milestones, assumptions, deliverables and estimated costs." },
  { name: "Engineer", short: "Build with quality and scale in mind.",
    detail: "Build, test, review and iterate with regular communication." },
  { name: "Deliver", short: "Ship, measure and iterate.",
    detail: "Deploy, document, hand over and verify the solution." },
  { name: "Support", short: "Maintain and evolve.",
    detail: "Provide agreed maintenance, improvements and ongoing technical support." },
];

export const afterEnquiry = {
  draft: true,
  items: [
  { name: "We read it", detail: "Both founders see every enquiry. There is no sales team in between." },
  { name: "We talk", detail: "If it looks like a fit, we arrange a call to understand the problem and its constraints. If it is not, we say so." },
  { name: "We write it down", detail: "You get a written scope with assumptions, deliverables and estimated cost before any commitment." },
  ],
};

// Remove any model the founders do not intend to offer.
export const engagementModels = {
  draft: true,
  items: [
    { name: "Fixed scope", detail: "A defined outcome, an agreed set of deliverables and an agreed price. Suits well-understood problems." },
    { name: "Time and material", detail: "Work billed for the time spent, with priorities reviewed together as you learn. Suits evolving products." },
    { name: "Ongoing support", detail: "A recurring arrangement for maintenance, improvements and technical advice after delivery." },
  ],
};

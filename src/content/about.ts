import { todo } from "./placeholders";

export const about = {
  draft: true,
  heading: "An engineering lab built by two engineers.",
  intro:
    "Corvus Duo Labs is an independent engineering lab focused on designing and building practical technology solutions. We combine engineering expertise, product thinking and experimentation to solve complex problems and turn ideas into reliable systems.",
  why: todo("WHY THE FOUNDERS STARTED CORVUS DUO LABS"),
  sections: [
    { title: "How we think about engineering", body: "Precision over decoration. Clarity over complexity. Engineering over hype. We prefer a simple system that is understood to a clever one that is not." },
    { title: "Problems we want to work on", body: "Systems that have to connect, processes that should not need a person, and products that need a sound first version. We are most useful where the problem is not yet well defined." },
    { title: "How we work with people", body: "You deal directly with the founders. We share progress as it happens, explain trade-offs in plain language and tell you early when something is not working." },
  ],
};

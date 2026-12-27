import { articles } from "./labs";
import { hasProjects } from "./projects";

// Work and Labs join the menu once there is something to show on them.
export const navigation = [
  { label: "Home", href: "/" },
  ...(hasProjects ? [{ label: "Work", href: "/work" }] : []),
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  ...(articles.length > 0 ? [{ label: "Labs", href: "/labs" }] : []),
];

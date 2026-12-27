import { todo } from "./placeholders";

export const site = {
  name: "Corvus Duo Labs",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  description:
    "Corvus Duo Labs is an independent engineering studio focused on designing and building software, intelligent systems and digital products that solve real-world problems.",
  email: todo("COMPANY BUSINESS EMAIL"),
  linkedin: todo("LINKEDIN COMPANY URL"),
  region: todo("COMPANY LOCATION / SERVICE REGION"),
};

// City-level only. Needs a founder to confirm the city.
export const location = {
  draft: true,
  lines: ["LAT 13.08° N", "LON 80.27° E", "// CHENNAI, IN"],
};

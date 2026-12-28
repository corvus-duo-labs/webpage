import { isPlaceholder, todo } from "./placeholders";

export const site = {
  name: "Corvus Duo Labs",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  description:
    "Corvus Duo Labs is an independent engineering lab focused on designing and building software, intelligent systems and digital products that solve real-world problems.",
  email: "contact@corvusduo.com",
  linkedin: "https://www.linkedin.com/company/corvus-duo-labs",
  // Web3Forms access key for the contact form. It is meant to be public.
  formKey: todo("WEB3FORMS ACCESS KEY"),
  region: "Chennai, India and Chemnitz, Germany",
};

export const formIsConnected = !isPlaceholder(site.formKey);

// City-level only.
export const location = {
  lines: ["LAT 13.08° N", "LON 80.27° E", "// CHENNAI, IN"],
};

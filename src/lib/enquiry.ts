export const fields = ["name", "email", "company", "project", "budget", "timeline"] as const;
export type Field = (typeof fields)[number];
export type Enquiry = Record<Field, string>;

const limits: Record<Field, number> = { name: 120, email: 254, company: 160, project: 5000, budget: 120, timeline: 120 };

export function readEnquiry(form: FormData): Enquiry {
  const read = (name: Field) => {
    const value = form.get(name);
    return typeof value === "string" ? value.trim() : "";
  };
  return Object.fromEntries(fields.map((f) => [f, read(f)])) as Enquiry;
}

export function validateEnquiry(e: Enquiry): Partial<Record<Field, string>> {
  const errors: Partial<Record<Field, string>> = {};
  if (!e.name) errors.name = "Enter your name.";
  if (!e.email) errors.email = "Enter your work email.";
  else if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]{2,}$/.test(e.email)) errors.email = "Enter an email address like name@company.com.";
  if (!e.project) errors.project = "Tell us a little about the project.";
  else if (e.project.length < 20) errors.project = "Add a sentence or two so we can understand the problem.";
  for (const f of fields)
    if (e[f].length > limits[f]) errors[f] = `Keep this under ${limits[f].toLocaleString("en")} characters.`;
  return errors;
}

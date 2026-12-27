import { aboutStrip } from "@/content/home";
import { hasProjects } from "@/content/projects";
import { Eyebrow, TextLink } from "./ui";

export function AboutIntroduction() {
  return (
    <section className={`section-y ${hasProjects ? "bg-midnight" : "bg-navy"}`}>
      <div className="shell rise grid gap-10 lg:grid-cols-[7fr_5fr] lg:items-end">
        <div>
          <Eyebrow>{aboutStrip.eyebrow}</Eyebrow>
          <h2 className="mt-6 max-w-[16ch] text-h2 font-semibold">{aboutStrip.heading}</h2>
        </div>
        <div>
          <p className="max-w-[50ch] text-lg text-muted">{aboutStrip.body}</p>
          <div className="mt-6"><TextLink href="/about">Meet the founders</TextLink></div>
        </div>
      </div>
    </section>
  );
}

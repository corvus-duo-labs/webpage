import type { Metadata } from "next";
import { ContactCTA } from "@/components/ContactCTA";
import { Founders } from "@/components/Founders";
import { Text } from "@/components/Text";
import { PageHeader } from "@/components/ui";
import { about } from "@/content/about";

export const metadata: Metadata = {
  title: "About",
  description: "Corvus Duo Labs is a founder-led engineering studio. What the name means, how we work and who is behind it.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="About" title={about.heading}>
        <p>{about.intro}</p>
      </PageHeader>

      <Founders />

      <section className="section-y shell">
        {[{ title: "Why we started", body: about.why }, ...about.sections].map(({ title, body }) => (
          <div key={title} className="rise grid gap-4 border-b border-line py-10 first:pt-0 last:border-0 last:pb-0 lg:grid-cols-[5fr_7fr] lg:gap-20">
            <h2 className="text-h3 font-semibold">{title}</h2>
            <p className="max-w-[60ch] text-lg text-muted"><Text>{body}</Text></p>
          </div>
        ))}
      </section>
      <ContactCTA />

      <section aria-label="What the name means" className="shell py-20 lg:py-28">
        <dl className="grid border-y border-line md:grid-cols-3">
          {about.name.map(({ term, meaning }) => (
            <div key={term} className="rise border-line py-10 not-last:border-b md:px-10 md:not-last:border-r md:not-last:border-b-0 md:first:pl-0">
              <dt className="font-display text-h2 font-semibold">{term}</dt>
              <dd className="mt-4 max-w-[34ch] text-muted">{meaning}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}

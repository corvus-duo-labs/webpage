import type { Metadata } from "next";
import { ContactCTA } from "@/components/ContactCTA";
import { Founders } from "@/components/Founders";
import { Text } from "@/components/Text";
import { PageHeader } from "@/components/ui";
import { about } from "@/content/about";

export const metadata: Metadata = {
  title: "About",
  description: "Corvus Duo Labs is a founder-led engineering lab. How we work and who is behind it.",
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
    </>
  );
}

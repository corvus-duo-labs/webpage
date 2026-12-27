import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { isPlaceholder, Text } from "@/components/Text";
import { PageHeader } from "@/components/ui";
import { afterEnquiry } from "@/content/process";
import { site } from "@/content/site";
import { mailIsConfigured } from "@/lib/mail";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell Corvus Duo Labs about a problem worth solving. Send a project enquiry straight to the founders.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const details = [
    { label: "Email", value: site.email, href: `mailto:${site.email}` },
    { label: "LinkedIn", value: site.linkedin, href: site.linkedin },
    { label: "Based in", value: site.region },
  ];
  return (
    <>
      <PageHeader eyebrow="Contact" title="Tell us about the problem.">
        <p>A few sentences are enough. You do not need a specification, a budget or a finished idea.</p>
      </PageHeader>
      <div className="shell grid gap-20 pb-32 lg:grid-cols-[7fr_4fr] lg:gap-24">
        <div>
          {!mailIsConfigured() && (
            <p className="mb-9 rounded-[3px] border border-dashed border-steel px-5 py-4 text-muted">
              This form is not connected to an inbox yet, so messages cannot be delivered.
            </p>
          )}
          <ContactForm />
        </div>
        <aside className="space-y-14">
          <section>
            <h2 className="text-h4 font-semibold">What happens next</h2>
            <ol className="mt-3">
              {afterEnquiry.items.map(({ name, detail }) => (
                <li key={name} className="border-b border-line py-5 last:border-0">
                  <h3 className="font-sans! font-semibold tracking-normal!">{name}</h3>
                  <p className="mt-1 text-muted">{detail}</p>
                </li>
              ))}
            </ol>
          </section>
          <section>
            <h2 className="text-h4 font-semibold">Reach us directly</h2>
            <dl className="mt-5 space-y-4">
              {details.map(({ label, value, href }) => (
                <div key={label}>
                  <dt className="text-sm text-steel">{label}</dt>
                  <dd className="mt-1">
                    {href && !isPlaceholder(value) ? <a href={href} className="link-line hover:text-bright">{value.replace(/^https?:\/\/(www\.)?/, "")}</a> : <Text>{value}</Text>}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        </aside>
      </div>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { isPlaceholder, Text } from "@/components/Text";
import { ArrowIcon, buttonClass, PageHeader } from "@/components/ui";
import { afterEnquiry } from "@/content/process";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell Corvus Duo Labs about a problem worth solving. Email a project enquiry straight to the founders.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const details = [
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
          <h2 className="text-h3 font-semibold">Send us an email</h2>
          <p className="mt-5 max-w-[56ch] text-lg text-muted">
            Tell us who you are, what you are trying to solve, and any budget or timeline you already have in mind.
          </p>
          <p className="mt-8 text-lg">
            {isPlaceholder(site.email) ? (
              <Text>{site.email}</Text>
            ) : (
              <a href={`mailto:${site.email}?subject=Project%20enquiry`} className={buttonClass}>
                {site.email}
                <ArrowIcon arrow="right" />
              </a>
            )}
          </p>
          <p className="mt-8 max-w-[44ch] text-sm text-muted">
            We use your details only to respond to you. See the <Link href="/privacy" className="text-white underline underline-offset-4 hover:text-bright">Privacy Policy</Link>.
          </p>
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
            <h2 className="text-h4 font-semibold">Elsewhere</h2>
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

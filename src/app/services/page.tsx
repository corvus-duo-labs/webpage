import type { Metadata } from "next";
import { ContactCTA } from "@/components/ContactCTA";
import { FAQ } from "@/components/FAQ";
import { ProcessStep } from "@/components/ProcessStep";
import { SecurityPrinciples } from "@/components/SecurityPrinciples";
import { serviceIcons } from "@/components/ServiceCard";
import { Text } from "@/components/Text";
import { Eyebrow, PageHeader, TextLink } from "@/components/ui";
import { engagementModels, stages } from "@/content/process";
import { services, type Service } from "@/content/services";

export const metadata: Metadata = {
  title: "Services",
  description: "Software engineering, product development, AI and automation, and enterprise solutions: what we deliver, how we work and how to start.",
  alternates: { canonical: "/services" },
};

const jumps = [
  ...services.map(({ slug, name }) => ({ href: `#${slug}`, label: name })),
  { href: "#process", label: "How we work" },
  { href: "#security", label: "Security" },
  { href: "#faq", label: "FAQ" },
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader eyebrow="Services" title="What we build, and what you get.">
        <p>Four areas of work, described by the problems they solve and the things we hand over at the end.</p>
      </PageHeader>
      <nav aria-label="On this page" className="shell">
        <ul className="flex flex-wrap gap-x-8 gap-y-2 border-y border-line py-5 text-sm">
          {jumps.map(({ href, label }) => <li key={href}><a href={href} className="link-line inline-block py-1 text-muted hover:text-white">{label}</a></li>)}
        </ul>
      </nav>

      {services.map((service) => <ServiceDetail key={service.slug} service={service} />)}

      <section id="process" className="section-y bg-navy">
        <div className="shell grid gap-14 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <div>
            <Eyebrow>How we work</Eyebrow>
            <h2 className="mt-6 max-w-[14ch] text-h2 font-semibold">Five stages, no surprises.</h2>
            <p className="mt-6 max-w-[44ch] text-lg text-muted">Every project moves through the same stages. Small ones move through them quickly.</p>
          </div>
          <ol className="border-t border-line">
            {stages.map((stage, i) => <ProcessStep key={stage.name} index={i} name={stage.name}>{stage.detail}</ProcessStep>)}
          </ol>
        </div>
        <div className="shell mt-24">
          <h2 className="text-h3 font-semibold">Ways to engage</h2>
          <ul className="mt-8 grid gap-10 border-t border-line pt-9 md:grid-cols-3">
            {engagementModels.items.map(({ name, detail }) => (
              <li key={name}>
                <h3 className="text-h4 font-semibold">{name}</h3>
                <p className="mt-3 max-w-[40ch] text-muted">{detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <SecurityPrinciples />
      <FAQ />
      <ContactCTA />
    </>
  );
}

function ServiceDetail({ service }: { service: Service }) {
  const Icon = serviceIcons[service.icon];
  const rows = [
    ["The problem", service.problem],
    ["Who it is for", service.audience],
    ["How we approach it", service.methods],
    ["Typical stages", service.stages],
    ["Technologies", service.technologies],
  ];
  return (
    <section id={service.slug} className="shell">
      <div className="rise grid gap-12 border-b border-line py-20 lg:grid-cols-[5fr_7fr] lg:gap-20 lg:py-28">
        <div>
          <Icon aria-hidden strokeWidth={1.4} className="size-10 text-bright" />
          <h2 className="mt-8 text-h2 font-semibold">{service.name}</h2>
          <p className="mt-5 max-w-[40ch] text-lg text-muted">{service.summary}</p>
          <h3 className="mt-10 text-h4 font-semibold">What you get</h3>
          <ul className="mt-4 space-y-3 text-muted">
            {service.delivers.map((item) => (
              <li key={item} className="flex gap-4 before:mt-3 before:h-px before:w-4 before:shrink-0 before:bg-electric">{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <dl>
            {rows.map(([term, text]) => (
              <div key={term} className="grid gap-2 border-b border-line py-6 first:pt-0 sm:grid-cols-[11rem_1fr] sm:gap-6">
                <dt className="font-semibold">{term}</dt>
                <dd className="text-muted"><Text>{text}</Text></dd>
              </div>
            ))}
          </dl>
          <div className="mt-7"><TextLink href="/contact">Start a conversation</TextLink></div>
        </div>
      </div>
    </section>
  );
}

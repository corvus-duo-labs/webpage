import type { Metadata } from "next";
import { AboutIntroduction } from "@/components/AboutIntroduction";
import { Approach } from "@/components/Approach";
import { CapabilityStrip } from "@/components/CapabilityStrip";
import { ContactCTA } from "@/components/ContactCTA";
import { FeaturedWork } from "@/components/FeaturedWork";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { hasProjects } from "@/content/projects";
import { site } from "@/content/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  logo: `${site.url}/brand/logo-dark.svg`,
  description: site.description,
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
      <Hero />
      <CapabilityStrip />
      <Services />
      <Approach />
      {hasProjects && <FeaturedWork />}
      <AboutIntroduction />
      <ContactCTA />
    </>
  );
}

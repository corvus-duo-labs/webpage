import Image from "next/image";
import mountains from "@/images/contact-mountains.webp";
import { contactCta } from "@/content/home";
import { ButtonLink, Eyebrow } from "./ui";

export function ContactCTA() {
  return (
    <section className="relative overflow-hidden border-t border-line bg-midnight">
      <div className="shell relative z-10 grid gap-10 pt-24 pb-80 lg:grid-cols-[7fr_5fr] lg:pt-32 lg:pb-[clamp(22rem,30vw,34rem)]">
        <div className="rise">
          <Eyebrow>{contactCta.eyebrow}</Eyebrow>
          <h2 className="mt-6 max-w-[14ch] text-h1 font-bold">{contactCta.heading}</h2>
        </div>
        <div className="rise lg:pt-12">
          <p className="max-w-[40ch] text-lg text-muted">{contactCta.body}</p>
          <ButtonLink href="/contact" className="mt-8">Get in touch</ButtonLink>
        </div>
      </div>
      <Image src={mountains} alt="" sizes="(min-width: 1024px) 100vw, 1024px" className="fade-up absolute inset-x-0 bottom-0 h-[24rem] w-full object-cover object-[48%_50%] lg:h-[clamp(26rem,35.2vw,44rem)]" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-midnight to-transparent" />
    </section>
  );
}

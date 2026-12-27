import { servicesIntro } from "@/content/home";
import { services } from "@/content/services";
import { ServiceCard } from "./ServiceCard";
import { Eyebrow } from "./ui";

export function Services() {
  return (
    <section id="services" className="section-y bg-navy">
      <div className="shell">
        <div className="rise grid items-end gap-8 lg:grid-cols-[7fr_5fr]">
          <div>
            <Eyebrow>{servicesIntro.eyebrow}</Eyebrow>
            <h2 className="mt-6 max-w-[14ch] text-h2 font-semibold">{servicesIntro.heading}</h2>
          </div>
          <p className="max-w-[46ch] text-lg text-muted lg:justify-self-end">{servicesIntro.body}</p>
        </div>
        <ul className="mt-16 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => <li key={service.slug} className="rise"><ServiceCard service={service} /></li>)}
        </ul>
      </div>
    </section>
  );
}

import Image from "next/image";
import feathers from "@/images/approach-feathers.webp";
import { approach } from "@/content/home";
import { stages } from "@/content/process";
import { ProcessStep } from "./ProcessStep";
import { Eyebrow } from "./ui";

export function Approach() {
  return (
    <section className="grid overflow-hidden bg-midnight lg:grid-cols-[38fr_62fr]">
      <div className="relative h-72 sm:h-96 lg:h-auto">
        <Image src={feathers} alt="Close view of dark raven feathers with water droplets under blue light" fill sizes="(min-width: 1024px) 38vw, 100vw" className="fade-right object-cover" />
      </div>
      <div className="section-y grid gap-12 px-[clamp(1.25rem,5vw,5rem)] xl:grid-cols-[1.15fr_0.85fr] xl:gap-12 2xl:pr-[max(5rem,calc((100vw-1320px)/2))]">
        <div className="rise xl:self-center">
          <Eyebrow>{approach.eyebrow}</Eyebrow>
          <h2 className="mt-6 max-w-[13ch] text-h2 font-semibold">{/* word joiner: keeps "engineering-first" on one line */ approach.heading.replaceAll("-", "-\u2060")}</h2>
        </div>
        <ol className="xl:border-l xl:border-line xl:pl-10">
          {stages.slice(0, 4).map((stage, i) => <ProcessStep key={stage.name} index={i} name={stage.name}>{stage.short}</ProcessStep>)}
        </ol>
      </div>
    </section>
  );
}

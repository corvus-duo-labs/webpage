import Image from "next/image";
import raven from "@/images/hero-raven.webp";
import { hero } from "@/content/home";
import { hasProjects } from "@/content/projects";
import { location } from "@/content/site";
import { ButtonLink, Eyebrow, TextLink } from "./ui";

const delay = (ms: number) => ({ animationDelay: `${ms}ms` });

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="shell relative z-10 lg:flex lg:min-h-[clamp(620px,48vw,900px)] lg:flex-col lg:justify-center">
        <div className="pt-14 pb-6 lg:w-[54%] lg:pt-10 lg:pb-24">
          <div className="enter"><Eyebrow>{hero.eyebrow}</Eyebrow></div>
          <h1 className="mt-8 text-hero font-bold">
            {hero.headline.map((line, i) => <span key={line} className="enter block" style={delay(90 + i * 90)}>{line} </span>)}
            <span className="enter block text-electric sm:whitespace-nowrap" style={delay(270)}>{hero.highlight}</span>
          </h1>
          <p style={delay(380)} className="enter mt-8 max-w-[38ch] text-lg text-muted">{hero.body}</p>
          <div style={delay(480)} className="enter mt-10 flex flex-wrap items-center gap-x-10 gap-y-4">
            {hasProjects ? <ButtonLink href="/work">Explore our work</ButtonLink> : <ButtonLink href="/contact">Discuss a project</ButtonLink>}
            <TextLink href="#services" arrow="down">What we do</TextLink>
          </div>
        </div>
      </div>

      <div className="relative ml-auto w-full max-w-[680px] lg:absolute lg:top-0 lg:right-0 lg:w-[51vw] lg:max-w-[960px]">
        <OrbitLines />
        <Image
          src={raven}
          alt="Side profile of a black raven with electric-blue light on its throat feathers"
          preload
          fetchPriority="high"
          quality={85}
          sizes="(min-width: 1024px) 51vw, 100vw"
          className="enter-raven hero-mask relative w-full mix-blend-lighten"
        />
        <div className="absolute bottom-[15%] left-[9%] hidden border-l border-electric py-1 pl-4 font-mono text-[0.6875rem] leading-5 text-muted sm:block">
          {location.lines.map((line) => <p key={line}>{line}</p>)}
        </div>
      </div>
    </section>
  );
}

function OrbitLines() {
  return (
    <svg aria-hidden viewBox="0 0 520 455" fill="none" className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block">
      <defs>
        <linearGradient id="orbit" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0.1" stopColor="#2496F3" stopOpacity="0.75" />
          <stop offset="0.6" stopColor="#2496F3" stopOpacity="0.1" />
        </linearGradient>
      </defs>
      <circle cx="272" cy="212" r="222" stroke="url(#orbit)" vectorEffect="non-scaling-stroke" />
      <path d="M95 62h14M102 55v14" stroke="#2496F3" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

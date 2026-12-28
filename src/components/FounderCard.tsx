import Image from "next/image";
import type { Founder } from "@/content/founders";

export function FounderCard({ founder }: { founder: Founder }) {
  const rows = [
    { term: "Expertise", detail: <ul className="space-y-1">{founder.expertise.map((area) => <li key={area}>{area}</li>)}</ul> },
    { term: "Experience", detail: founder.experience },
    { term: "Location", detail: founder.location },
    { term: "Email", detail: <a href={`mailto:${founder.email}`} className="link-line break-all hover:text-bright">{founder.email}</a> },
  ];
  return (
    <article className="flex h-full flex-col rounded-md border border-line bg-surface/40 p-7 sm:p-10">
      {founder.photo && <Image src={founder.photo} alt={`Portrait of ${founder.name}`} sizes="(min-width: 1024px) 40vw, 90vw" className="mb-9 aspect-4/3 w-full rounded-[3px] object-cover grayscale" />}
      <h3 className="text-h3 font-semibold">{founder.name}</h3>
      <p className="mt-3 text-muted">{founder.role}</p>
      <dl className="mt-8 border-t border-line">
        {rows.map(({ term, detail }) => (
          <div key={term} className="grid gap-1 border-b border-line py-4 last:border-0 last:pb-0 sm:grid-cols-[8rem_1fr]">
            <dt className="text-steel">{term}</dt>
            <dd>{detail}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}

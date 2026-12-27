import Image from "next/image";
import type { Founder } from "@/content/founders";
import { isPlaceholder, Text } from "./Text";

export function FounderCard({ founder }: { founder: Founder }) {
  const rows = [
    ["Experience", founder.experience],
    ["Organization", founder.organization],
    ["Expertise", founder.expertise.join(", ")],
    ["Location", founder.location],
  ];
  return (
    <article className="flex h-full flex-col rounded-md border border-line bg-surface/40 p-7 sm:p-10">
      {founder.photo && <Image src={founder.photo} alt={`Portrait of ${founder.name}`} sizes="(min-width: 1024px) 40vw, 90vw" className="mb-9 aspect-4/3 w-full rounded-[3px] object-cover grayscale" />}
      <h3 className="text-h3 font-semibold"><Text>{founder.name}</Text></h3>
      <p className="mt-3 text-muted">{founder.position}, <Text>{founder.role}</Text></p>
      <p className="mt-7 leading-loose text-muted"><Text>{founder.bio}</Text></p>
      <dl className="mt-8 border-t border-line">
        {rows.map(([term, text]) => (
          <div key={term} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[8rem_1fr]">
            <dt className="text-steel">{term}</dt>
            <dd><Text>{text}</Text></dd>
          </div>
        ))}
      </dl>
      <p className="mt-auto pt-8">
        {isPlaceholder(founder.linkedin) ? <Text>{founder.linkedin}</Text> : <a href={founder.linkedin} rel="noopener" className="font-semibold underline underline-offset-4 hover:text-bright">LinkedIn profile</a>}
      </p>
    </article>
  );
}

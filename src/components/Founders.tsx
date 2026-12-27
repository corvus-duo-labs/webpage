import { founders } from "@/content/founders";
import { FounderCard } from "./FounderCard";
import { Eyebrow } from "./ui";

export function Founders() {
  return (
    <section className="section-y bg-navy">
      <div className="shell">
        <Eyebrow>Co-founders</Eyebrow>
        <h2 className="mt-6 text-h2 font-semibold">The People Behind Corvus</h2>
        <ul className="mt-14 grid gap-8 lg:grid-cols-2">
          {founders.map((founder) => <li key={founder.name} className="rise"><FounderCard founder={founder} /></li>)}
        </ul>
      </div>
    </section>
  );
}

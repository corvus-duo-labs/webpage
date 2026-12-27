import { security } from "@/content/security";
import { Eyebrow } from "./ui";

export function SecurityPrinciples() {
  return (
    <section id="security" className="section-y bg-midnight">
      <div className="shell grid gap-14 lg:grid-cols-[4fr_8fr] lg:gap-20">
        <div className="lg:sticky lg:top-36 lg:self-start">
          <Eyebrow>Working safely</Eyebrow>
          <h2 className="mt-6 text-h2 font-semibold">{security.heading}</h2>
          <p className="mt-6 text-lg text-muted">{security.intro}</p>
        </div>
        <dl className="grid gap-x-12 sm:grid-cols-2">
          {security.items.map(({ title, body }) => (
            <div key={title} className="rise border-t border-line py-8">
              <dt className="font-display text-h4 font-semibold">{title}</dt>
              <dd className="mt-3 text-muted">{body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

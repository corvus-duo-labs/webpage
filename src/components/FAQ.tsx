import { faq } from "@/content/faq";
import { Accordion } from "./Accordion";
import { Eyebrow } from "./ui";

export function FAQ() {
  return (
    <section id="faq" className="section-y bg-navy">
      <div className="shell grid gap-14 lg:grid-cols-[4fr_8fr] lg:gap-20">
        <div className="rise">
          <Eyebrow>FAQ</Eyebrow>
          <h2 className="mt-6 text-h2 font-semibold">Questions people ask first.</h2>
        </div>
        <Accordion items={faq.items} />
      </div>
    </section>
  );
}

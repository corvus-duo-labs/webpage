import type { Metadata } from "next";
import { PageHeader, TextLink } from "@/components/ui";
import { articles, labCategories } from "@/content/labs";

export const metadata: Metadata = {
  title: "Labs",
  description: "Experiments, research and engineering notes from Corvus Duo Labs.",
  alternates: { canonical: "/labs" },
  // Keep the empty page out of search results until there is something to read.
  ...(articles.length === 0 && { robots: { index: false } }),
};

export default function LabsPage() {
  return (
    <>
      <PageHeader eyebrow="Labs" title="Where we test ideas before trusting them.">
        <p>Notes, prototypes and research from our own work. We publish what we learned, including what did not work.</p>
      </PageHeader>
      <section className="shell pb-32">
        {articles.length === 0 ? (
          <div className="border-t border-line pt-12 lg:grid lg:grid-cols-[7fr_5fr] lg:gap-20">
            <div>
              <h2 className="text-h3 font-semibold">Nothing published yet.</h2>
              <p className="mt-4 max-w-[48ch] text-lg text-muted">The first notes will appear here when they are worth your time. Until then, our services page explains how we work.</p>
              <div className="mt-6"><TextLink href="/services">See how we work</TextLink></div>
            </div>
            <div className="mt-14 lg:mt-0">
              <h3 className="font-sans! text-sm tracking-normal! text-steel">What we will write about</h3>
              <ul className="mt-4">{labCategories.map((name) => <li key={name} className="border-b border-line py-3.5 text-muted">{name}</li>)}</ul>
            </div>
          </div>
        ) : (
          <ul className="border-t border-line">
            {articles.map(({ title, category, date, summary, href }) => (
              <li key={href} className="border-b border-line py-10">
                <p className="font-mono text-label text-steel">{category} / {date}</p>
                <h2 className="mt-3 text-h3 font-semibold"><a href={href} className="hover:text-bright">{title}</a></h2>
                <p className="mt-3 max-w-[62ch] text-muted">{summary}</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}

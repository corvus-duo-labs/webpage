import { legal } from "@/content/legal";
import { Text } from "./Text";
import { PageHeader } from "./ui";

export function LegalPage({ title, sections }: { title: string; sections: { title: string; body: string }[] }) {
  return (
    <>
      <PageHeader eyebrow="Legal" title={title}><p>Effective <Text>{legal.updated}</Text></p></PageHeader>
      <div className="shell space-y-12 pb-32">
        {sections.map(({ title, body }) => (
          <section key={title} className="max-w-[68ch]">
            <h2 className="text-h3 font-semibold">{title}</h2>
            <p className="mt-4 text-lg text-muted"><Text>{body}</Text></p>
          </section>
        ))}
      </div>
    </>
  );
}

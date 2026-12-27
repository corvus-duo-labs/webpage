import { ButtonLink, PageHeader } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="min-h-[60vh]">
      <PageHeader eyebrow="404" title="This page does not exist."><p>The link may be old, or the address may have a typo.</p></PageHeader>
      <div className="shell -mt-8 pb-32"><ButtonLink href="/">Go to the homepage</ButtonLink></div>
    </div>
  );
}

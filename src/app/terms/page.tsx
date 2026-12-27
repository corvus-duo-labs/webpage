import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { legal } from "@/content/legal";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms for using the Corvus Duo Labs website.",
  alternates: { canonical: "/terms" },
};

export default function Page() {
  return <LegalPage title="Terms of Use" sections={legal.terms} />;
}

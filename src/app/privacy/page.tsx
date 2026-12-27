import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { legal } from "@/content/legal";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "What Corvus Duo Labs does with the information you send through this website.",
  alternates: { canonical: "/privacy" },
};

export default function Page() {
  return <LegalPage title="Privacy Policy" sections={legal.privacy} />;
}

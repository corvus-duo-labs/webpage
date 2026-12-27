import Image from "next/image";
import Link from "next/link";
import { navigation } from "@/content/navigation";
import { isPreview } from "@/content/placeholders";
import { site } from "@/content/site";
import { isPlaceholder, Text } from "./Text";

const link = "link-line py-1 text-muted hover:text-white";

export function Footer() {
  return (
    <footer className="border-t border-line bg-midnight">
      <div className="shell grid gap-14 py-16 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] lg:gap-8 lg:py-20">
        <div>
          <Image src="/brand/logo-white.svg" alt="Corvus Duo Labs" width={369} height={135} unoptimized className="h-[60px] w-auto" />
          <p className="mt-6 max-w-[38ch] text-muted">An independent, founder-led engineering studio building practical technology for complex problems.</p>
        </div>
        <FooterList title="Explore">
          {navigation.map(({ label, href }) => (
            <li key={href}><Link href={href} className={link}>{label}</Link></li>
          ))}
        </FooterList>
        <FooterList title="Contact">
          <li><Link href="/contact" className={link}>Start a conversation</Link></li>
          <li>{isPlaceholder(site.email) ? <Text>{site.email}</Text> : <a href={`mailto:${site.email}`} className={link}>{site.email}</a>}</li>
          <li>{isPlaceholder(site.linkedin) ? <Text>{site.linkedin}</Text> : <a href={site.linkedin} rel="noopener" className={link}>LinkedIn</a>}</li>
        </FooterList>
        <FooterList title="Legal">
          <li><Link href="/privacy" className={link}>Privacy Policy</Link></li>
          <li><Link href="/terms" className={link}>Terms of Use</Link></li>
        </FooterList>
      </div>
      <div className="shell flex flex-wrap justify-between gap-x-8 gap-y-3 border-t border-line/60 py-7 text-sm text-steel">
        <p>© {new Date().getFullYear()} {site.name}</p>
        {isPreview && <p className="font-mono text-label">PREVIEW: contains unconfirmed content</p>}
      </div>
    </footer>
  );
}

function FooterList({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="font-mono! text-label font-normal tracking-[0.12em]! text-steel uppercase">{title}</h2>
      <ul className="mt-5 space-y-3">{children}</ul>
    </div>
  );
}

import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-4 font-mono text-label uppercase tracking-[0.12em] text-muted">
      <span aria-hidden className="h-px w-8 bg-electric" />
      {children}
    </p>
  );
}

const icons = { right: ArrowRight, up: ArrowUpRight, down: ArrowDown };
const moves = {
  right: "group-hover:translate-x-1",
  up: "group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
  down: "group-hover:translate-y-0.5",
};
type Arrow = keyof typeof icons;

export function ArrowIcon({ arrow, className = "" }: { arrow: Arrow; className?: string }) {
  const Icon = icons[arrow];
  return <Icon aria-hidden className={`size-4.5 shrink-0 transition-transform duration-200 ${moves[arrow]} ${className}`} />;
}

/** Dark text on electric blue: 6.4:1 contrast. White would only reach 2.9:1. */
export const buttonClass =
  "group inline-flex min-h-12 items-center justify-center gap-3 rounded-[3px] bg-electric px-6 py-3 font-semibold text-midnight transition-colors duration-200 hover:bg-bright disabled:cursor-wait disabled:opacity-70";

export function ButtonLink({ href, arrow = "right", className = "", children }: { href: string; arrow?: Arrow; className?: string; children: ReactNode }) {
  return (
    <Link href={href} className={`${buttonClass} ${className}`}>
      {children}
      <ArrowIcon arrow={arrow} />
    </Link>
  );
}

export function TextLink({ href, arrow = "right", children }: { href: string; arrow?: Arrow; children: ReactNode }) {
  return (
    <Link href={href} className="group inline-flex min-h-11 items-center gap-3 font-semibold text-white transition-colors duration-200 hover:text-bright">
      <span className="border-b border-steel pb-1 transition-colors group-hover:border-bright">{children}</span>
      <ArrowIcon arrow={arrow} />
    </Link>
  );
}

export function PageHeader({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <header className="shell pt-16 pb-20 lg:pt-28 lg:pb-28">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1 className="mt-7 max-w-[18ch] text-h1 font-bold">{title}</h1>
      {children && <div className="mt-8 max-w-[62ch] text-lg text-muted">{children}</div>}
    </header>
  );
}

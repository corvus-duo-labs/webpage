import Link from "next/link";
import { capabilities } from "@/content/home";
import { ArrowIcon } from "./ui";

export function CapabilityStrip() {
  return (
    <nav aria-label="Areas of work" className="shell relative z-10">
      <ul className="relative grid gap-x-3 min-[360px]:grid-cols-2 sm:gap-x-6 border-t border-line py-4 font-mono text-label sm:tracking-[0.06em] uppercase before:absolute before:-top-px before:left-0 before:h-px before:w-12 before:bg-electric lg:grid-cols-4">
        {capabilities.map(({ label, href }, i) => (
          <li key={href}>
            <Link href={href} className="group inline-flex min-h-12 items-center gap-2 whitespace-nowrap text-white transition-colors hover:text-bright">
              <span><span className="text-steel">0{i + 1} /</span> {label}</span>
              <ArrowIcon arrow="up" className="size-3.5! text-steel group-hover:text-bright" />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

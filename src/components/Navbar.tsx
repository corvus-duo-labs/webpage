"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navigation } from "@/content/navigation";
import { ButtonLink } from "./ui";

const bar = "absolute left-0 h-0.5 w-full rounded-full bg-white transition-[transform,opacity] duration-300 ease-settle";
const item = (open: boolean) =>
  `transition-[opacity,transform] duration-450 ease-settle ${open ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"}`;

export function Navbar() {
  const pathname = usePathname();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname; // changing page closes the menu

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenOn(null);
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden"; // the page stays still behind the menu
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const current = (href: string) => (pathname === href || (href !== "/" && pathname.startsWith(`${href}/`)) ? "page" : undefined);

  return (
    <header className="sticky top-0 z-40 bg-midnight/90 backdrop-blur-md">
      <div className="shell flex h-20 items-center justify-between lg:h-24">
        <Link href="/" aria-label="Corvus Duo Labs, home" className="shrink-0">
          <Image src="/brand/logo-white.svg" alt="" width={369} height={135} unoptimized loading="eager" className="h-[52px] w-auto lg:h-[60px]" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-10 md:flex lg:gap-14">
          {navigation.map(({ label, href }) => (
            <Link key={href} href={href} aria-current={current(href)} className="link-line py-2 text-sm font-semibold text-white hover:text-bright aria-[current=page]:text-bright">
              {label}
            </Link>
          ))}
          <ButtonLink href="/contact" arrow="up" className="min-h-11! px-5! py-2! text-sm">Get in touch</ButtonLink>
        </nav>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpenOn(open ? null : pathname)}
          className="-mr-3 grid size-12 place-items-center md:hidden"
        >
          <span aria-hidden className="relative block h-3.5 w-6">
            <span className={`${bar} top-0 ${open ? "translate-y-1.5 rotate-45" : ""}`} />
            <span className={`${bar} top-1.5 ${open ? "scale-x-0 opacity-0" : ""}`} />
            <span className={`${bar} top-3 ${open ? "-translate-y-1.5 -rotate-45" : ""}`} />
          </span>
        </button>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Main"
        inert={!open}
        className={`absolute inset-x-0 top-full h-[calc(100dvh-5rem)] overflow-y-auto bg-midnight transition-[clip-path,visibility] duration-450 ease-settle md:hidden ${open ? "visible [clip-path:inset(0)]" : "invisible [clip-path:inset(0_0_100%_0)]"}`}
      >
        <ul className="shell flex flex-col pt-6">
          {navigation.map(({ label, href }, i) => (
            <li key={href} className={`border-b border-line ${item(open)}`} style={{ transitionDelay: open ? `${90 + i * 60}ms` : "0ms" }}>
              <Link href={href} aria-current={current(href)} onClick={() => setOpenOn(null)} className="block py-5 font-display text-h3 font-semibold aria-[current=page]:text-bright">
                {label}
              </Link>
            </li>
          ))}
          <li className={`pt-8 ${item(open)}`} style={{ transitionDelay: open ? `${90 + navigation.length * 60}ms` : "0ms" }} onClick={() => setOpenOn(null)}>
            <ButtonLink href="/contact" className="w-full">Get in touch</ButtonLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}

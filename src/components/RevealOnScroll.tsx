"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Fades in each `.rise` element the first time it scrolls into view. */
export function RevealOnScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          (target as HTMLElement).dataset.reveal = "in";
          observer.unobserve(target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    for (const el of document.querySelectorAll<HTMLElement>(".rise")) {
      if (el.dataset.reveal === "in" || el.getBoundingClientRect().top < innerHeight) continue;
      el.dataset.reveal = "wait";
      observer.observe(el);
    }
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}

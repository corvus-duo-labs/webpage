"use client";

import { Plus } from "lucide-react";
import { useId, useState } from "react";

export function Accordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const id = useId();

  return (
    <div className="border-t border-line">
      {items.map(({ q, a }, i) => {
        const isOpen = open === i;
        return (
          <div key={q} className="border-b border-line">
            <h3 className="text-h4 font-semibold">
              <button
                type="button"
                id={`${id}-q${i}`}
                aria-expanded={isOpen}
                aria-controls={`${id}-a${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-start justify-between gap-6 py-6 text-left transition-colors hover:text-bright"
              >
                {q}
                <Plus aria-hidden className={`mt-1 size-5 shrink-0 text-electric transition-transform duration-300 ease-settle ${isOpen ? "rotate-45" : ""}`} />
              </button>
            </h3>
            {/* Animating the grid row from 0fr to 1fr opens to the text's own height. */}
            <div
              id={`${id}-a${i}`}
              role="region"
              aria-labelledby={`${id}-q${i}`}
              inert={!isOpen}
              className={`grid transition-[grid-template-rows,opacity] duration-350 ease-settle ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
            >
              <div className="overflow-hidden">
                <p className="max-w-[62ch] pb-7 text-muted">{a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

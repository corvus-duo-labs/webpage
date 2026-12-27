// Prints copy, and outlines any [PLACEHOLDER] in it so it cannot pass for fact.
export function Text({ children }: { children: string }) {
  return children.split(/(\[[^\]]+\])/).map((part, i) =>
    part.startsWith("[") ? (
      <span key={i} className="box-decoration-clone rounded-sm border border-dashed border-steel/70 px-1.5 py-0.5 font-mono text-[0.8em] font-normal tracking-normal text-muted">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

export const isPlaceholder = (text: string) => text.startsWith("[");

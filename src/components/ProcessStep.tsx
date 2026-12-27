export function ProcessStep({ index, name, children }: { index: number; name: string; children: string }) {
  return (
    <li className="rise grid grid-cols-[3.5rem_1fr] border-b border-line py-6 last:border-b-0">
      <span aria-hidden className="pt-0.5 font-mono text-lg text-electric">0{index + 1}</span>
      <div>
        <h3 className="text-h4 font-semibold">{name}</h3>
        <p className="mt-1 text-muted">{children}</p>
      </div>
    </li>
  );
}

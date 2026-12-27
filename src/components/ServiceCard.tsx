import Link from "next/link";
import { Box, Layers, Waypoints, Zap } from "lucide-react";
import type { Service } from "@/content/services";
import { ArrowIcon } from "./ui";

export const serviceIcons = { layers: Layers, box: Box, zap: Zap, network: Waypoints };

export function ServiceCard({ service }: { service: Service }) {
  const Icon = serviceIcons[service.icon];
  return (
    <Link href={`/services#${service.slug}`} className="group flex h-full flex-col rounded-md border border-line bg-surface/40 p-7 transition-colors duration-200 hover:border-electric/70 hover:bg-surface xl:p-8">
      <span className="flex items-start justify-between">
        <Icon aria-hidden strokeWidth={1.4} className="size-9 text-white transition-colors group-hover:text-bright" />
        <ArrowIcon arrow="up" className="text-muted group-hover:text-bright" />
      </span>
      <h3 className="mt-10 text-h4 font-semibold">{service.name}</h3>
      <p className="mt-4 text-muted">{service.summary}</p>
    </Link>
  );
}

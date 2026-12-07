import Image from "next/image";
import { MapPin } from "lucide-react";
import type { ProjectItem } from "@/types/domain";
import { Tag } from "@/components/ui/Tag";

interface ProjectCardProps {
  readonly project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group flex flex-col bg-paper border border-hairline rounded-xs overflow-hidden hover:border-forest-900/35 transition-colors">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-forest-950">
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-forest-950/65 via-transparent to-transparent"
          aria-hidden="true"
        />
        <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 bg-paper/95 px-2.5 py-1 text-xs text-forest-900 rounded-xs">
            <MapPin className="h-3.5 w-3.5 text-leaf-600 shrink-0" aria-hidden="true" />
            <span>{project.location}</span>
          </div>
          <span className="tabular-meta text-[11px] px-2 py-1 bg-forest-950/85 text-alabaster rounded-xs">
            {project.year}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Tag tone="leaf">{project.sector}</Tag>
          <span className="text-[11px] text-ink-500">{project.clientType}</span>
        </div>

        <h3 className="font-editorial text-[22px] leading-snug text-forest-900">
          {project.title}
        </h3>

        <p className="text-sm leading-relaxed text-ink-700 flex-1">
          {project.scopeSummary}
        </p>

        <div className="pt-4 border-t border-hairline">
          <p className="tabular-meta text-[10px] uppercase tracking-[0.15em] text-gold-600 mb-1">
            Teknik Sonuç
          </p>
          <p className="text-[13px] leading-relaxed text-forest-900 font-medium">
            {project.outcome}
          </p>
        </div>
      </div>
    </article>
  );
}

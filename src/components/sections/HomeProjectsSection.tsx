import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import type { ProjectItem, ProjectSector } from "@/types/domain";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ActionLink } from "@/components/ui/Button";
import { Tag } from "@/components/ui/Tag";

interface HomeProjectsSectionProps {
  readonly projects: readonly ProjectItem[];
  readonly sectors: readonly ProjectSector[];
}

export function HomeProjectsSection({ projects, sectors }: HomeProjectsSectionProps) {
  const [leadProject, ...secondaryProjects] = projects;

  return (
    <Section tone="paper" spacing="lg">
      <Container>
        <SectionHeader
          eyebrow="Saha Çalışmaları"
          title="Farklı sanayi ve enerji sektörlerinde tamamlanan uygulamalar."
          action={
            <ActionLink href="/projeler" variant="secondary" size="md">
              <span>Tüm Projeler</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ActionLink>
          }
        />

        {leadProject ? (
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Lead wide architectural project */}
            <article className="lg:col-span-7 flex flex-col border border-hairline bg-alabaster rounded-xs overflow-hidden">
              <div className="relative aspect-[16/10] w-full bg-forest-950 overflow-hidden">
                <Image
                  src={leadProject.image}
                  alt={leadProject.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
                <div className="absolute bottom-3.5 left-4 flex items-center gap-1.5 bg-paper/95 px-3 py-1 text-xs text-forest-900 rounded-xs">
                  <MapPin className="h-3.5 w-3.5 text-leaf-600" aria-hidden="true" />
                  <span>{leadProject.location}</span>
                </div>
              </div>

              <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <Tag tone="leaf">{leadProject.sector}</Tag>
                    <span className="text-xs text-ink-500">{leadProject.clientType}</span>
                  </div>
                  <h3 className="font-editorial text-2xl sm:text-[1.7rem] text-forest-900 leading-snug">
                    {leadProject.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-700">
                    {leadProject.scopeSummary}
                  </p>
                </div>

                <div className="pt-4 border-t border-hairline">
                  <p className="text-xs font-semibold text-leaf-600 uppercase tracking-[0.1em] mb-1">
                    Elde Edilen Sonuç
                  </p>
                  <p className="text-sm font-medium text-forest-900">{leadProject.outcome}</p>
                </div>
              </div>
            </article>

            {/* Stacked secondary studies */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              {secondaryProjects.map((project) => (
                <article
                  key={project.id}
                  className="flex-1 flex flex-col justify-between border border-hairline bg-paper p-6 sm:p-7 rounded-xs hover:border-forest-900/35 transition-colors"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs text-ink-500">
                      <Tag tone="neutral">{project.sector}</Tag>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-leaf-600" aria-hidden="true" />
                        {project.location}
                      </span>
                    </div>
                    <h3 className="font-editorial text-xl text-forest-900 leading-snug">
                      {project.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-ink-700">
                      {project.scopeSummary}
                    </p>
                  </div>

                  <p className="mt-5 pt-4 border-t border-hairline text-[13px] font-medium text-forest-900">
                    {project.outcome}
                  </p>
                </article>
              ))}
            </div>
          </div>
        ) : null}

        <div className="mt-10 pt-7 border-t border-hairline flex flex-wrap items-center justify-between gap-4 text-xs text-ink-500">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="font-semibold text-forest-900">Faaliyet Gösterilen Sektörler:</span>
            {sectors.map((sector) => (
              <span key={sector}>{sector}</span>
            ))}
          </div>
          <Link
            href="/projeler"
            className="font-semibold text-forest-900 hover:text-leaf-600 transition-colors"
          >
            Sektöre göre filtrele →
          </Link>
        </div>
      </Container>
    </Section>
  );
}

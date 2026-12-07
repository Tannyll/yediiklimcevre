"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import type { ServiceItem } from "@/types/domain";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ActionLink } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

interface HomeServicesSectionProps {
  readonly services: readonly ServiceItem[];
}

export function HomeServicesSection({ services }: HomeServicesSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = services[activeIndex] ?? services[0];

  return (
    <Section tone="alabaster" spacing="lg" bordered={false}>
      <Container>
        <SectionHeader
          eyebrow="Uzmanlık Alanlarımız"
          title="Yedi temel çevre mühendisliği disiplininde uçtan uca hizmet."
          description="Bir hizmet başlığı seçerek teknik kapsamı, ilgili yönetmeliği ve süreç detaylarını önizleyebilirsiniz."
          action={
            <ActionLink href="/hizmetlerimiz" variant="secondary" size="md">
              <span>Tüm Hizmet Kataloğu</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ActionLink>
          }
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Interactive vertical index */}
          <div
            role="tablist"
            aria-label="Hizmet alanları"
            className="lg:col-span-5 divide-y divide-hairline border-y border-hairline"
          >
            {services.map((service, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={service.slug}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={cn(
                    "group relative flex w-full items-center justify-between gap-4 py-4.5 px-4 text-left transition-colors cursor-pointer",
                    isSelected ? "bg-paper" : "hover:bg-sage-50/70"
                  )}
                >
                  {isSelected ? (
                    <span
                      className="absolute inset-y-0 left-0 w-[3px] bg-gold-400"
                      aria-hidden="true"
                    />
                  ) : null}

                  <div className="flex items-baseline gap-4 min-w-0">
                    <span
                      className={cn(
                        "tabular-meta text-xs shrink-0",
                        isSelected ? "text-gold-600 font-medium" : "text-ink-500"
                      )}
                    >
                      {service.index}
                    </span>
                    <span
                      className={cn(
                        "text-[15px] leading-snug truncate",
                        isSelected
                          ? "text-forest-900 font-semibold"
                          : "text-ink-700 font-medium group-hover:text-forest-900"
                      )}
                    >
                      {service.shortTitle}
                    </span>
                  </div>

                  <ArrowRight
                    className={cn(
                      "h-4 w-4 shrink-0 transition-transform",
                      isSelected
                        ? "text-forest-900 translate-x-0.5"
                        : "text-ink-500/40 group-hover:text-forest-900"
                    )}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Live detail preview canvas */}
          {activeService ? (
            <div
              role="tabpanel"
              className="lg:col-span-7 bg-paper border border-hairline rounded-xs overflow-hidden"
            >
              <div className="relative aspect-[16/8] w-full bg-forest-950 overflow-hidden">
                <Image
                  src={activeService.image}
                  alt={activeService.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
                <div className="absolute bottom-3.5 left-4 bg-forest-950/88 px-3 py-1.5 text-[11px] text-gold-300 rounded-xs">
                  {activeService.regulations[0]}
                </div>
              </div>

              <div className="p-7 sm:p-9 space-y-6">
                <div className="space-y-2.5">
                  <h3 className="font-editorial text-2xl sm:text-[1.75rem] text-forest-900 leading-snug">
                    {activeService.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-700">
                    {activeService.overview}
                  </p>
                </div>

                <ul className="space-y-2.5 pt-2 border-t border-hairline">
                  {activeService.scope.slice(0, 3).map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-ink-700"
                    >
                      <Check
                        className="h-4 w-4 mt-0.5 text-leaf-500 shrink-0"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <Link
                    href={`/hizmetlerimiz/${activeService.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-forest-900 hover:text-leaf-600 transition-colors"
                  >
                    <span>Süreç ve Mevzuat Detayını İncele</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>

                  <Link
                    href={`/iletisim?hizmet=${activeService.slug}`}
                    className="text-xs font-medium text-gold-600 hover:underline underline-offset-4"
                  >
                    Bu hizmet için bilgi al
                  </Link>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </Container>
    </Section>
  );
}

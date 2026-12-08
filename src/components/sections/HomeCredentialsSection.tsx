"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, FileText } from "lucide-react";
import type { CertificationItem } from "@/types/domain";
import { siteConfig } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Modal } from "@/components/ui/Modal";
import { CertificationDetailBody } from "@/components/domain/CertificationDetailBody";

interface HomeCredentialsSectionProps {
  readonly certifications: readonly CertificationItem[];
}

export function HomeCredentialsSection({ certifications }: HomeCredentialsSectionProps) {
  const [selected, setSelected] = useState<CertificationItem | null>(null);

  return (
    <Section tone="sage" spacing="lg">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Official corporate colophon drawn from company stamp */}
          <div className="lg:col-span-4 space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-leaf-600">
                Yetki ve Resmi Kayıt
              </p>
              <h2 className="font-editorial text-3xl text-forest-900 leading-tight">
                Şeffaf kurumsal kimlik ve mevzuat yeterliliği.
              </h2>
            </div>

            <div className="bg-paper border border-hairline p-6 rounded-xs space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gold-600">
                Resmi Şirket Künyesi
              </p>
              <dl className="space-y-3 text-sm">
                <div>
                  <dt className="text-[11px] text-ink-500">Ticari Ünvan</dt>
                  <dd className="font-semibold text-forest-900 mt-0.5">{siteConfig.legalName}</dd>
                </div>
                <div>
                  <dt className="text-[11px] text-ink-500">Merkez Adres</dt>
                  <dd className="text-ink-700 mt-0.5 leading-relaxed">
                    {siteConfig.contact.headquarters.fullAddress}
                  </dd>
                </div>
                <div className="pt-2 border-t border-hairline flex items-baseline justify-between gap-2">
                  <dt className="text-[11px] text-ink-500">{siteConfig.registry.taxOffice}</dt>
                  <dd className="tabular-meta text-sm font-semibold text-forest-900">
                    {siteConfig.registry.taxNumber}
                  </dd>
                </div>
              </dl>
            </div>

            <Link
              href="/hakkimizda#belgeler"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest-900 hover:text-leaf-600 transition-colors"
            >
              <span>Tüm yetki ve standart detayları</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Interactive architectural ledger of authorizations & standards */}
          <div className="lg:col-span-8 bg-paper border border-hairline rounded-xs divide-y divide-hairline">
            {certifications.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelected(item)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelected(item);
                  }
                }}
                className="group w-full px-6 py-5 text-left grid gap-3 sm:grid-cols-12 sm:items-center hover:bg-sage-50/70 transition-colors cursor-pointer"
              >
                <div className="sm:col-span-3">
                  <p className="tabular-meta text-xs font-medium text-gold-600">{item.code}</p>
                  <p className="text-[11px] text-ink-500 mt-0.5">{item.category}</p>
                </div>
                <div className="sm:col-span-6 space-y-1">
                  <h3 className="text-[15px] font-semibold text-forest-900 group-hover:text-leaf-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-ink-500 line-clamp-1">{item.authority}</p>
                </div>
                <div className="sm:col-span-3 flex flex-wrap sm:justify-end items-center gap-3">
                  {item.documentUrl ? (
                    <a
                      href={item.documentUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold bg-gold-100 text-gold-600 border border-gold-400/50 hover:bg-gold-400 hover:text-forest-950 transition-colors rounded-xs"
                    >
                      <FileText className="h-3 w-3" aria-hidden="true" />
                      <span>PDF</span>
                    </a>
                  ) : null}
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-forest-900 group-hover:text-leaf-600">
                    <span>Detay</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>

      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.title ?? ""}
        subtitle={selected ? `${selected.code} — ${selected.category}` : undefined}
      >
        {selected ? <CertificationDetailBody certification={selected} /> : null}
      </Modal>
    </Section>
  );
}

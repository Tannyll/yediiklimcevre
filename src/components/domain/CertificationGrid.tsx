"use client";

import { useState } from "react";
import { CheckCircle2, FileCheck2, Scale } from "lucide-react";
import type { CertificationItem } from "@/types/domain";
import { Modal } from "@/components/ui/Modal";
import { Tag } from "@/components/ui/Tag";
import { cn } from "@/lib/cn";

interface CertificationGridProps {
  readonly certifications: readonly CertificationItem[];
  readonly tone?: "light" | "dark";
}

export function CertificationGrid({
  certifications,
  tone = "light",
}: CertificationGridProps) {
  const [selected, setSelected] = useState<CertificationItem | null>(null);
  const isDark = tone === "dark";

  return (
    <>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {certifications.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelected(item)}
            className={cn(
              "group flex flex-col justify-between text-left p-6 border rounded-xs transition-colors cursor-pointer",
              isDark
                ? "bg-forest-900/60 border-white/12 hover:border-gold-400/60 hover:bg-forest-900"
                : "bg-paper border-hairline hover:border-forest-900/45"
            )}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span
                  className={cn(
                    "tabular-meta text-[11px] uppercase tracking-[0.14em]",
                    isDark ? "text-gold-300" : "text-gold-600"
                  )}
                >
                  {item.code}
                </span>
                <Tag tone={isDark ? "dark" : "leaf"}>{item.category}</Tag>
              </div>

              <h3
                className={cn(
                  "font-editorial text-xl leading-snug transition-colors",
                  isDark
                    ? "text-alabaster group-hover:text-gold-300"
                    : "text-forest-900 group-hover:text-leaf-600"
                )}
              >
                {item.title}
              </h3>

              <p
                className={cn(
                  "text-sm leading-relaxed",
                  isDark ? "text-sage-200/80" : "text-ink-700"
                )}
              >
                {item.summary}
              </p>
            </div>

            <div
              className={cn(
                "mt-6 pt-4 border-t flex items-center justify-between text-xs",
                isDark ? "border-white/10 text-sage-200/80" : "border-hairline text-ink-500"
              )}
            >
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2
                  className={cn("h-3.5 w-3.5", isDark ? "text-leaf-400" : "text-leaf-600")}
                  aria-hidden="true"
                />
                <span>{item.status}</span>
              </span>
              <span
                className={cn(
                  "font-medium underline-offset-4 group-hover:underline",
                  isDark ? "text-gold-300" : "text-forest-900"
                )}
              >
                Kapsamı Görüntüle
              </span>
            </div>
          </button>
        ))}
      </div>

      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.title ?? ""}
        subtitle={selected ? `${selected.code} — ${selected.category}` : undefined}
      >
        {selected ? (
          <div className="space-y-5">
            <div className="grid gap-3 sm:grid-cols-2 border border-hairline bg-alabaster p-4 rounded-xs text-xs">
              <div className="space-y-1">
                <p className="tabular-meta uppercase tracking-[0.14em] text-gold-600 flex items-center gap-1.5">
                  <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Kurum / Standart
                </p>
                <p className="text-ink-900 font-medium">{selected.authority}</p>
              </div>
              <div className="space-y-1">
                <p className="tabular-meta uppercase tracking-[0.14em] text-gold-600 flex items-center gap-1.5">
                  <Scale className="h-3.5 w-3.5" aria-hidden="true" />
                  Yasal Dayanak
                </p>
                <p className="text-ink-900 font-medium">{selected.legalBasis}</p>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-ink-700">{selected.summary}</p>

            <div className="space-y-2.5">
              <p className="tabular-meta text-[11px] uppercase tracking-[0.15em] text-forest-900 font-medium">
                Yetkinlik ve Hizmet Kapsamı
              </p>
              <ul className="space-y-2">
                {selected.scopeDetails.map((detail) => (
                  <li key={detail} className="flex items-start gap-2.5 text-sm text-ink-700">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-gold-500" aria-hidden="true" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : null}
      </Modal>
    </>
  );
}

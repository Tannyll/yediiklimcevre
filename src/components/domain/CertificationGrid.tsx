"use client";

import { useState } from "react";
import { CheckCircle2, FileText } from "lucide-react";
import type { CertificationItem } from "@/types/domain";
import { Modal } from "@/components/ui/Modal";
import { Tag } from "@/components/ui/Tag";
import { CertificationDetailBody } from "@/components/domain/CertificationDetailBody";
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
          <div
            key={item.id}
            role="button"
            tabIndex={0}
            onClick={() => setSelected(item)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setSelected(item);
              }
            }}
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
                "mt-6 pt-4 border-t flex flex-wrap items-center justify-between gap-2 text-xs",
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

              <div className="flex items-center gap-3">
                {item.documentUrl ? (
                  <a
                    href={item.documentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className={cn(
                      "inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-semibold border rounded-xs transition-colors",
                      isDark
                        ? "bg-gold-400/20 text-gold-300 border-gold-400/40 hover:bg-gold-400 hover:text-forest-950"
                        : "bg-gold-100 text-gold-600 border-gold-400/50 hover:bg-gold-400 hover:text-forest-950"
                    )}
                  >
                    <FileText className="h-3 w-3" aria-hidden="true" />
                    <span>Belge (PDF)</span>
                  </a>
                ) : null}
                <span
                  className={cn(
                    "font-medium underline-offset-4 group-hover:underline",
                    isDark ? "text-gold-300" : "text-forest-900"
                  )}
                >
                  Kapsam
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.title ?? ""}
        subtitle={selected ? `${selected.code} — ${selected.category}` : undefined}
      >
        {selected ? <CertificationDetailBody certification={selected} /> : null}
      </Modal>
    </>
  );
}

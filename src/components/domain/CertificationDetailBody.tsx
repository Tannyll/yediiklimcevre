import { ExternalLink, FileCheck2, FileText, Scale } from "lucide-react";
import type { CertificationItem } from "@/types/domain";

interface CertificationDetailBodyProps {
  readonly certification: CertificationItem;
}

export function CertificationDetailBody({ certification }: CertificationDetailBodyProps) {
  return (
    <div className="space-y-5">
      <div className="grid gap-3 sm:grid-cols-2 border border-hairline bg-alabaster p-4 rounded-xs text-xs">
        <div className="space-y-1">
          <p className="font-semibold uppercase tracking-[0.1em] text-gold-600 flex items-center gap-1.5">
            <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
            Kurum / Standart
          </p>
          <p className="text-ink-900 font-medium">{certification.authority}</p>
        </div>
        <div className="space-y-1">
          <p className="font-semibold uppercase tracking-[0.1em] text-gold-600 flex items-center gap-1.5">
            <Scale className="h-3.5 w-3.5" aria-hidden="true" />
            Yasal Dayanak
          </p>
          <p className="text-ink-900 font-medium">{certification.legalBasis}</p>
        </div>
      </div>

      <p className="text-sm leading-relaxed text-ink-700">{certification.summary}</p>

      <div className="space-y-2.5">
        <p className="text-xs font-semibold uppercase tracking-[0.1em] text-forest-900">
          Yetkinlik ve Hizmet Kapsamı
        </p>
        <ul className="space-y-2">
          {certification.scopeDetails.map((detail) => (
            <li key={detail} className="flex items-start gap-2.5 text-sm text-ink-700">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-gold-500" aria-hidden="true" />
              <span>{detail}</span>
            </li>
          ))}
        </ul>
      </div>

      {certification.documentUrl ? (
        <div className="pt-4 border-t border-hairline">
          <a
            href={certification.documentUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-forest-900 text-alabaster px-4 py-2.5 text-xs font-semibold hover:bg-forest-800 transition-colors rounded-xs"
          >
            <FileText className="h-4 w-4 text-gold-300" aria-hidden="true" />
            <span>Resmi Belge Dosyasını Görüntüle</span>
            <ExternalLink className="h-3.5 w-3.5 text-gold-300" aria-hidden="true" />
          </a>
        </div>
      ) : null}
    </div>
  );
}

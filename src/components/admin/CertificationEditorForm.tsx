"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { ArrowLeft, Save } from "lucide-react";
import { saveCertificationAction, type ActionFeedbackState } from "@/lib/actions/panel-actions";
import { PANEL_PATHS } from "@/lib/auth/paths";
import { CERTIFICATION_CATEGORIES, CERTIFICATION_STATUSES } from "@/data/taxonomies";
import type { CertificationItem } from "@/types/domain";
import { Button } from "@/components/ui/Button";
import { DocumentUploader } from "@/components/admin/DocumentUploader";

const INPUT_CLASS =
  "w-full bg-paper border border-hairline px-3.5 py-2.5 text-sm text-ink-900 rounded-xs focus:border-forest-900 focus:outline-none";

interface CertificationEditorFormProps {
  readonly certification?: CertificationItem;
}

const INITIAL_STATE: ActionFeedbackState = {};

export function CertificationEditorForm({ certification }: CertificationEditorFormProps) {
  const [state, formAction, isPending] = useActionState(
    saveCertificationAction,
    INITIAL_STATE
  );
  const [documentUrl, setDocumentUrl] = useState(certification?.documentUrl ?? "");
  const isEditing = Boolean(certification);

  return (
    <form action={formAction} className="max-w-4xl space-y-6">
      {certification ? <input type="hidden" name="id" value={certification.id} /> : null}

      {state.error ? (
        <div
          role="alert"
          className="border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 rounded-xs"
        >
          {state.error}
        </div>
      ) : null}

      <div className="bg-paper border border-hairline p-6 sm:p-8 rounded-xs space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label htmlFor="cert-code" className="block text-xs font-semibold text-ink-900">
              Belge / Standart Kodu veya Numarası *
            </label>
            <input
              id="cert-code"
              name="code"
              type="text"
              required
              defaultValue={certification?.code ?? ""}
              placeholder="Örn. CSB-CYB / Belge No: 2026-..."
              className={INPUT_CLASS}
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="cert-category" className="block text-xs font-semibold text-ink-900">
              Kategori *
            </label>
            <select
              id="cert-category"
              name="category"
              required
              defaultValue={certification?.category ?? CERTIFICATION_CATEGORIES[0]}
              className={INPUT_CLASS}
            >
              {CERTIFICATION_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="cert-title" className="block text-xs font-semibold text-ink-900">
            Belge / Yetki Başlığı *
          </label>
          <input
            id="cert-title"
            name="title"
            type="text"
            required
            defaultValue={certification?.title ?? ""}
            placeholder="Örn. Çevre Danışmanlık Firması Yeterlik Belgesi"
            className={INPUT_CLASS}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label htmlFor="cert-authority" className="block text-xs font-semibold text-ink-900">
              Veren Kurum / Standart Otoritesi *
            </label>
            <input
              id="cert-authority"
              name="authority"
              type="text"
              required
              defaultValue={certification?.authority ?? ""}
              placeholder="Örn. T.C. Çevre, Şehircilik ve İklim Değişikliği Bakanlığı"
              className={INPUT_CLASS}
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="cert-status" className="block text-xs font-semibold text-ink-900">
              Geçerlilik Durumu *
            </label>
            <select
              id="cert-status"
              name="status"
              required
              defaultValue={certification?.status ?? CERTIFICATION_STATUSES[0]}
              className={INPUT_CLASS}
            >
              {CERTIFICATION_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="cert-legal" className="block text-xs font-semibold text-ink-900">
            Yasal Dayanak / Standart Referansı *
          </label>
          <input
            id="cert-legal"
            name="legalBasis"
            type="text"
            required
            defaultValue={certification?.legalBasis ?? ""}
            placeholder="Örn. Çevre Yönetimi Hizmetleri Hakkında Yönetmelik"
            className={INPUT_CLASS}
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="cert-summary" className="block text-xs font-semibold text-ink-900">
            Kısa Açıklama *
          </label>
          <textarea
            id="cert-summary"
            name="summary"
            rows={3}
            required
            defaultValue={certification?.summary ?? ""}
            className={INPUT_CLASS}
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="cert-scope" className="block text-xs font-semibold text-ink-900">
            Kapsam Maddeleri (Her satıra 1 madde) *
          </label>
          <textarea
            id="cert-scope"
            name="scopeDetails"
            rows={4}
            required
            defaultValue={certification?.scopeDetails.join("\n") ?? ""}
            placeholder={"İlk yetki veya kapsam maddesi\nİkinci kapsam maddesi"}
            className={INPUT_CLASS}
          />
        </div>

        <div className="space-y-2 pt-2 border-t border-hairline">
          <p className="block text-xs font-semibold text-ink-900">
            Resmi Belge / Sertifika Dosyası (İsteğe bağlı — PDF veya Görsel)
          </p>
          <DocumentUploader
            name="documentUrl"
            value={documentUrl}
            onChange={setDocumentUrl}
            folder="certifications"
          />
        </div>

        <div className="pt-4 border-t border-hairline flex flex-wrap items-center justify-between gap-4">
          <Link
            href={PANEL_PATHS.certifications}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-700 hover:text-forest-900"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Belge Listesine Dön</span>
          </Link>

          <Button type="submit" variant="primary" size="md" disabled={isPending}>
            <Save className="h-4 w-4 text-gold-300" aria-hidden="true" />
            <span>
              {isPending
                ? "Kaydediliyor..."
                : isEditing
                  ? "Belgeyi Güncelle"
                  : "Belgeyi Kaydet"}
            </span>
          </Button>
        </div>
      </div>
    </form>
  );
}

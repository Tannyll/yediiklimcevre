"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { ArrowLeft, Save } from "lucide-react";
import { saveProjectAction, type ActionFeedbackState } from "@/lib/actions/panel-actions";
import { PANEL_PATHS } from "@/lib/auth/paths";
import { MEDIA_PRESETS, SITE_MEDIA } from "@/data/media";
import { PROJECT_SECTORS } from "@/data/taxonomies";
import type { ProjectItem, ServiceItem } from "@/types/domain";
import { Button } from "@/components/ui/Button";
import { ImageUploader } from "@/components/admin/ImageUploader";

const INPUT_CLASS =
  "w-full bg-paper border border-hairline px-3.5 py-2.5 text-sm text-ink-900 rounded-xs focus:border-forest-900 focus:outline-none";

interface ProjectEditorFormProps {
  readonly project?: ProjectItem;
  readonly services: readonly ServiceItem[];
}

const INITIAL_STATE: ActionFeedbackState = {};

export function ProjectEditorForm({ project, services }: ProjectEditorFormProps) {
  const [state, formAction, isPending] = useActionState(saveProjectAction, INITIAL_STATE);
  const [imageUrl, setImageUrl] = useState(project?.image ?? SITE_MEDIA.gridInfrastructure);

  const isEditing = Boolean(project);

  return (
    <form action={formAction} className="space-y-8">
      {project ? <input type="hidden" name="id" value={project.id} /> : null}
      {project ? <input type="hidden" name="code" value={project.code} /> : null}

      {state.error ? (
        <div
          role="alert"
          className="border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 rounded-xs"
        >
          {state.error}
        </div>
      ) : null}

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8 bg-paper border border-hairline p-6 sm:p-8 rounded-xs space-y-6">
          <div className="space-y-1.5">
            <label htmlFor="prj-title" className="block text-xs font-semibold text-ink-900">
              Proje Başlığı *
            </label>
            <input
              id="prj-title"
              name="title"
              type="text"
              required
              defaultValue={project?.title ?? ""}
              placeholder="Örn. Entegre Metal İşleme Tesisi Çevre Yönetimi ve GSM Ruhsatı"
              className={INPUT_CLASS}
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor="prj-sector" className="block text-xs font-semibold text-ink-900">
                Sektör *
              </label>
              <select
                id="prj-sector"
                name="sector"
                required
                defaultValue={project?.sector ?? PROJECT_SECTORS[0]}
                className={INPUT_CLASS}
              >
                {PROJECT_SECTORS.map((sector) => (
                  <option key={sector} value={sector}>
                    {sector}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="prj-clientType" className="block text-xs font-semibold text-ink-900">
                Müşteri / Tesis Türü *
              </label>
              <input
                id="prj-clientType"
                name="clientType"
                type="text"
                required
                defaultValue={project?.clientType ?? ""}
                placeholder="Örn. Otomotiv Yan Sanayi Üreticisi"
                className={INPUT_CLASS}
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor="prj-location" className="block text-xs font-semibold text-ink-900">
                Lokasyon (İl / İlçe) *
              </label>
              <input
                id="prj-location"
                name="location"
                type="text"
                required
                defaultValue={project?.location ?? ""}
                placeholder="Örn. Kocaeli / Gebze OSB"
                className={INPUT_CLASS}
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="prj-year" className="block text-xs font-semibold text-ink-900">
                Tamamlanma Yılı *
              </label>
              <input
                id="prj-year"
                name="year"
                type="text"
                required
                defaultValue={project?.year ?? String(new Date().getFullYear())}
                placeholder="2026"
                className={INPUT_CLASS}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="prj-scope" className="block text-xs font-semibold text-ink-900">
              Proje Kapsam Özeti *
            </label>
            <textarea
              id="prj-scope"
              name="scopeSummary"
              rows={3}
              required
              defaultValue={project?.scopeSummary ?? ""}
              placeholder="Yürütülen çevre danışmanlığı, ÇED, izin veya ölçüm süreçlerini özetleyin."
              className={INPUT_CLASS}
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="prj-outcome" className="block text-xs font-semibold text-ink-900">
              Elde Edilen Teknik Sonuç *
            </label>
            <textarea
              id="prj-outcome"
              name="outcome"
              rows={2}
              required
              defaultValue={project?.outcome ?? ""}
              placeholder="Örn. 5 yıllık Çevre İzni kesintisiz yenilendi; denetim sıfır uygunsuzlukla tamamlandı."
              className={INPUT_CLASS}
            />
          </div>

          <fieldset className="space-y-2.5 pt-2 border-t border-hairline">
            <legend className="text-xs font-semibold text-ink-900">
              İlişkili Hizmet Alanları
            </legend>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {services.map((service) => (
                <label
                  key={service.slug}
                  className="flex items-center gap-2.5 text-xs text-ink-700 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    name="serviceSlugs"
                    value={service.slug}
                    defaultChecked={project?.serviceSlugs.includes(service.slug)}
                    className="h-4 w-4 accent-forest-900 rounded-xs"
                  />
                  <span>{service.shortTitle}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        {/* Right sidebar: image picker & publish controls */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-paper border border-hairline p-6 rounded-xs space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-leaf-600">
              Proje Görseli
            </p>

            <ImageUploader
              name="image"
              value={imageUrl}
              onChange={setImageUrl}
              folder="projects"
              presets={MEDIA_PRESETS}
            />

            <div className="space-y-1.5">
              <label htmlFor="prj-imageAlt" className="block text-xs font-medium text-ink-700">
                Görsel Alt Açıklaması (SEO)
              </label>
              <input
                id="prj-imageAlt"
                name="imageAlt"
                type="text"
                defaultValue={project?.imageAlt ?? ""}
                placeholder="Boş bırakılırsa proje başlığı kullanılır"
                className={INPUT_CLASS}
              />
            </div>
          </div>

          <div className="bg-paper border border-hairline p-6 rounded-xs space-y-5">
            <div className="space-y-1.5">
              <label htmlFor="prj-published" className="block text-xs font-semibold text-ink-900">
                Yayın Durumu
              </label>
              <select
                id="prj-published"
                name="published"
                defaultValue={project?.published === false ? "draft" : "published"}
                className={INPUT_CLASS}
              >
                <option value="published">Yayında (Ziyaretçiler görebilir)</option>
                <option value="draft">Taslak (Yalnızca panelde görünür)</option>
              </select>
            </div>

            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                name="featured"
                defaultChecked={project?.featured ?? false}
                className="mt-0.5 h-4 w-4 accent-forest-900 rounded-xs"
              />
              <span className="text-xs leading-relaxed text-ink-700">
                <strong className="block text-ink-900 font-semibold">
                  Ana Sayfada Öne Çıkar
                </strong>
                İşaretlenirse ana sayfadaki saha çalışmaları vitrininde yer alır.
              </span>
            </label>

            <div className="pt-4 border-t border-hairline flex flex-col gap-2.5">
              <Button type="submit" variant="primary" size="md" disabled={isPending} className="w-full">
                <Save className="h-4 w-4 text-gold-300" aria-hidden="true" />
                <span>
                  {isPending
                    ? "Kaydediliyor..."
                    : isEditing
                      ? "Değişiklikleri Kaydet"
                      : "Projeyi Yayınla"}
                </span>
              </Button>
              <Link
                href={PANEL_PATHS.projects}
                className="inline-flex items-center justify-center gap-1.5 py-2 text-xs font-medium text-ink-700 hover:text-forest-900"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Proje Listesine Dön</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}

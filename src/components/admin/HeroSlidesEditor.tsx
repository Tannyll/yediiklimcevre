"use client";

import { useActionState, useState } from "react";
import { ArrowDown, ArrowUp, CheckCircle2, Plus, Save, Trash2 } from "lucide-react";
import type { HeroSlide } from "@/data/hero-slides";
import { MEDIA_PRESETS, SITE_MEDIA } from "@/data/media";
import { saveHeroSlidesAction, type ActionFeedbackState } from "@/lib/actions/panel-actions";
import type { ServiceItem } from "@/types/domain";
import { Button } from "@/components/ui/Button";
import { ImageUploader } from "@/components/admin/ImageUploader";

const INPUT_CLASS =
  "w-full bg-paper border border-hairline px-3.5 py-2.5 text-sm text-ink-900 rounded-xs focus:border-forest-900 focus:outline-none";

interface HeroSlidesEditorProps {
  readonly initialSlides: readonly HeroSlide[];
  readonly services: readonly ServiceItem[];
}

const INITIAL_STATE: ActionFeedbackState = {};

export function HeroSlidesEditor({ initialSlides, services }: HeroSlidesEditorProps) {
  const [state, formAction, isPending] = useActionState(saveHeroSlidesAction, INITIAL_STATE);
  const [slides, setSlides] = useState<HeroSlide[]>(() => [...initialSlides]);

  const updateSlide = (id: string, patch: Partial<HeroSlide>) => {
    setSlides((prev) =>
      prev.map((slide) => (slide.id === id ? { ...slide, ...patch } : slide))
    );
  };

  const moveSlide = (index: number, direction: -1 | 1) => {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= slides.length) return;
    setSlides((prev) => {
      const next = [...prev];
      const [moved] = next.splice(index, 1);
      next.splice(targetIndex, 0, moved);
      return next;
    });
  };

  const addSlide = () => {
    if (slides.length >= 6) return;
    const nextIdx = slides.length + 1;
    setSlides((prev) => [
      ...prev,
      {
        id: `slide-${Date.now()}`,
        index: String(nextIdx).padStart(2, "0"),
        image: SITE_MEDIA.heroForest,
        imageAlt: "",
        label: "",
        caption: "",
        href: "/hizmetlerimiz",
      },
    ]);
  };

  const removeSlide = (id: string) => {
    if (slides.length <= 1) return;
    setSlides((prev) => prev.filter((slide) => slide.id !== id));
  };

  return (
    <form action={formAction} className="space-y-6">
      <input type="hidden" name="slidesJson" value={JSON.stringify(slides)} />

      {state.error ? (
        <div
          role="alert"
          className="border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 rounded-xs"
        >
          {state.error}
        </div>
      ) : null}

      {state.success ? (
        <div
          role="status"
          className="flex items-center gap-2.5 border border-sage-200 bg-sage-50 px-4 py-3 text-sm text-forest-900 rounded-xs"
        >
          <CheckCircle2 className="h-4 w-4 text-leaf-600 shrink-0" aria-hidden="true" />
          <span>{state.success}</span>
        </div>
      ) : null}

      <div className="space-y-6">
        {slides.map((slide, idx) => (
          <div
            key={slide.id}
            className="bg-paper border border-hairline p-6 sm:p-7 rounded-xs space-y-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-4">
              <span className="tabular-meta text-xs font-semibold text-gold-600">
                Slayt {String(idx + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
              </span>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={idx === 0}
                  onClick={() => moveSlide(idx, -1)}
                  aria-label="Yukarı taşı"
                  className="inline-flex h-8 w-8 items-center justify-center border border-hairline bg-paper text-ink-700 hover:border-forest-900 disabled:opacity-35 rounded-xs cursor-pointer"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  disabled={idx === slides.length - 1}
                  onClick={() => moveSlide(idx, 1)}
                  aria-label="Aşağı taşı"
                  className="inline-flex h-8 w-8 items-center justify-center border border-hairline bg-paper text-ink-700 hover:border-forest-900 disabled:opacity-35 rounded-xs cursor-pointer"
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
                {slides.length > 1 ? (
                  <button
                    type="button"
                    onClick={() => removeSlide(slide.id)}
                    className="inline-flex items-center gap-1 px-2.5 h-8 text-xs font-medium text-red-700 border border-red-200 hover:bg-red-50 rounded-xs cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Kaldır</span>
                  </button>
                ) : null}
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <ImageUploader
                  name={`slide-image-${idx}`}
                  value={slide.image}
                  onChange={(url) => updateSlide(slide.id, { image: url })}
                  folder="hero"
                  presets={MEDIA_PRESETS}
                />
              </div>

              <div className="lg:col-span-7 space-y-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-ink-900">
                    Kısa Etiket Başlığı *
                  </label>
                  <input
                    type="text"
                    required
                    value={slide.label}
                    onChange={(e) => updateSlide(slide.id, { label: e.target.value })}
                    placeholder="Örn. ÇED & Proje Tanıtım Dosyası"
                    className={INPUT_CLASS}
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-ink-900">
                    Görsel Açıklaması *
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={slide.caption}
                    onChange={(e) => updateSlide(slide.id, { caption: e.target.value })}
                    placeholder="Görselin sol alt kartında görünecek 1 cümlelik açıklama."
                    className={INPUT_CLASS}
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-ink-900">
                    Tıklandığında Gidilecek Sayfa *
                  </label>
                  <select
                    value={slide.href}
                    onChange={(e) => updateSlide(slide.id, { href: e.target.value })}
                    className={INPUT_CLASS}
                  >
                    <option value="/hizmetlerimiz">Tüm Hizmetlerimiz (/hizmetlerimiz)</option>
                    <option value="/projeler">Projeler ve Referanslar (/projeler)</option>
                    <option value="/mevzuat">Mevzuat ve Yayınlar (/mevzuat)</option>
                    <option value="/iletisim">İletişim (/iletisim)</option>
                    {services.map((service) => (
                      <option key={service.slug} value={`/hizmetlerimiz/${service.slug}`}>
                        Hizmet: {service.shortTitle}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-ink-700">
                    Görsel Alt Metni (SEO)
                  </label>
                  <input
                    type="text"
                    value={slide.imageAlt}
                    onChange={(e) => updateSlide(slide.id, { imageAlt: e.target.value })}
                    placeholder="Boş bırakılırsa etiket başlığı kullanılır"
                    className={INPUT_CLASS}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <button
          type="button"
          disabled={slides.length >= 6}
          onClick={addSlide}
          className="inline-flex items-center gap-1.5 border border-forest-900/25 bg-paper px-4 py-2.5 text-xs font-semibold text-forest-900 hover:bg-sage-50 disabled:opacity-40 rounded-xs cursor-pointer"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Yeni Slayt Ekle (En fazla 6)</span>
        </button>

        <Button type="submit" variant="primary" size="md" disabled={isPending}>
          <Save className="h-4 w-4 text-gold-300" aria-hidden="true" />
          <span>{isPending ? "Kaydediliyor..." : "Vitrini Kaydet ve Yayınla"}</span>
        </Button>
      </div>
    </form>
  );
}

"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { ArrowLeft, Plus, Save, Trash2 } from "lucide-react";
import { saveArticleAction, type ActionFeedbackState } from "@/lib/actions/panel-actions";
import { PANEL_PATHS } from "@/lib/auth/paths";
import { ARTICLE_CATEGORIES } from "@/data/taxonomies";
import { slugifyTurkish } from "@/lib/validation/admin";
import type { ArticleItem } from "@/types/domain";
import { Button } from "@/components/ui/Button";

interface EditableSection {
  id: string;
  heading: string;
  paragraphsText: string;
  bulletsText: string;
}

const INPUT_CLASS =
  "w-full bg-paper border border-hairline px-3.5 py-2.5 text-sm text-ink-900 rounded-xs focus:border-forest-900 focus:outline-none";

interface ArticleEditorFormProps {
  readonly article?: ArticleItem;
}

const INITIAL_STATE: ActionFeedbackState = {};

function createInitialSections(article?: ArticleItem): EditableSection[] {
  if (!article || article.sections.length === 0) {
    return [
      {
        id: "sec-1",
        heading: "",
        paragraphsText: "",
        bulletsText: "",
      },
    ];
  }

  return article.sections.map((section, idx) => ({
    id: `sec-${idx + 1}`,
    heading: section.heading,
    paragraphsText: section.paragraphs.join("\n\n"),
    bulletsText: (section.bullets ?? []).join("\n"),
  }));
}

export function ArticleEditorForm({ article }: ArticleEditorFormProps) {
  const [state, formAction, isPending] = useActionState(saveArticleAction, INITIAL_STATE);
  const [title, setTitle] = useState(article?.title ?? "");
  const [slug, setSlug] = useState(article?.slug ?? "");
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(Boolean(article));
  const [sections, setSections] = useState<EditableSection[]>(() =>
    createInitialSections(article)
  );

  const isEditing = Boolean(article);

  const handleTitleChange = (value: string) => {
    setTitle(value);
    if (!slugManuallyEdited) {
      setSlug(slugifyTurkish(value));
    }
  };

  const updateSection = (id: string, field: keyof Omit<EditableSection, "id">, value: string) => {
    setSections((prev) =>
      prev.map((sec) => (sec.id === id ? { ...sec, [field]: value } : sec))
    );
  };

  const addSection = () => {
    setSections((prev) => [
      ...prev,
      {
        id: `sec-${Date.now()}`,
        heading: "",
        paragraphsText: "",
        bulletsText: "",
      },
    ]);
  };

  const removeSection = (id: string) => {
    setSections((prev) => (prev.length > 1 ? prev.filter((sec) => sec.id !== id) : prev));
  };

  return (
    <form action={formAction} className="space-y-8">
      {article ? <input type="hidden" name="previousSlug" value={article.slug} /> : null}
      {article ? <input type="hidden" name="code" value={article.code} /> : null}
      <input type="hidden" name="sectionsJson" value={JSON.stringify(sections)} />

      {state.error ? (
        <div
          role="alert"
          className="border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 rounded-xs"
        >
          {state.error}
        </div>
      ) : null}

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-paper border border-hairline p-6 sm:p-8 rounded-xs space-y-5">
            <div className="space-y-1.5">
              <label htmlFor="art-title" className="block text-xs font-semibold text-ink-900">
                Yayın / Mevzuat Başlığı *
              </label>
              <input
                id="art-title"
                name="title"
                type="text"
                required
                value={title}
                onChange={(e) => handleTitleChange(e.target.value)}
                placeholder="Örn. 2027 Çevre Kanunu İdari Para Cezaları Güncellemesi"
                className={INPUT_CLASS}
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="art-slug" className="block text-xs font-semibold text-ink-900">
                URL Bağlantısı (Slug) *
              </label>
              <div className="flex items-center border border-hairline rounded-xs overflow-hidden bg-sage-50">
                <span className="px-3 text-xs text-ink-500 tabular-meta">/mevzuat/</span>
                <input
                  id="art-slug"
                  name="slug"
                  type="text"
                  required
                  value={slug}
                  onChange={(e) => {
                    setSlugManuallyEdited(true);
                    setSlug(e.target.value);
                  }}
                  className="w-full bg-paper px-3 py-2.5 text-sm text-ink-900 focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="art-excerpt" className="block text-xs font-semibold text-ink-900">
                Kısa Özet *
              </label>
              <textarea
                id="art-excerpt"
                name="excerpt"
                rows={3}
                required
                defaultValue={article?.excerpt ?? ""}
                placeholder="Liste kartlarında ve sayfa girişinde görünecek 1–2 cümlelik özet."
                className={INPUT_CLASS}
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="art-takeaways" className="block text-xs font-semibold text-ink-900">
                Öne Çıkan Teknik Noktalar (Her satıra 1 madde) *
              </label>
              <textarea
                id="art-takeaways"
                name="keyTakeaways"
                rows={4}
                required
                defaultValue={article?.keyTakeaways.join("\n") ?? ""}
                placeholder={"Her satıra bir özet madde yazın.\nİkinci önemli nokta..."}
                className={INPUT_CLASS}
              />
            </div>
          </div>

          {/* Dynamic sections builder */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-editorial text-xl text-forest-900">İçerik Bölümleri</h2>
              <button
                type="button"
                onClick={addSection}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest-900 border border-forest-900/25 bg-paper px-3 py-2 hover:bg-sage-50 transition-colors rounded-xs cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Bölüm Ekle</span>
              </button>
            </div>

            {sections.map((section, idx) => (
              <div
                key={section.id}
                className="bg-paper border border-hairline p-6 rounded-xs space-y-4"
              >
                <div className="flex items-center justify-between border-b border-hairline pb-3">
                  <span className="tabular-meta text-xs font-medium text-gold-600">
                    Bölüm 0{idx + 1}
                  </span>
                  {sections.length > 1 ? (
                    <button
                      type="button"
                      onClick={() => removeSection(section.id)}
                      className="inline-flex items-center gap-1 text-xs text-red-700 hover:underline cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Kaldır</span>
                    </button>
                  ) : null}
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-ink-900">
                    Alt Başlık *
                  </label>
                  <input
                    type="text"
                    required
                    value={section.heading}
                    onChange={(e) => updateSection(section.id, "heading", e.target.value)}
                    placeholder="Örn. Yönetmelik Kapsamındaki Yeni Yükümlülükler"
                    className={INPUT_CLASS}
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-ink-900">
                    Paragraflar (Paragraflar arasına boş satır bırakın) *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={section.paragraphsText}
                    onChange={(e) => updateSection(section.id, "paragraphsText", e.target.value)}
                    placeholder="Bölüm metnini buraya yazın..."
                    className={INPUT_CLASS}
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-ink-700">
                    Madde Listesi (İsteğe bağlı — her satıra 1 madde)
                  </label>
                  <textarea
                    rows={3}
                    value={section.bulletsText}
                    onChange={(e) => updateSection(section.id, "bulletsText", e.target.value)}
                    placeholder="İsterseniz bu bölümün altına maddeler ekleyebilirsiniz."
                    className={INPUT_CLASS}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right sidebar metadata & submit */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-paper border border-hairline p-6 rounded-xs space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-leaf-600">
              Yayın Bilgileri
            </p>

            <div className="space-y-1.5">
              <label htmlFor="art-category" className="block text-xs font-semibold text-ink-900">
                Kategori *
              </label>
              <select
                id="art-category"
                name="category"
                required
                defaultValue={article?.category ?? ARTICLE_CATEGORIES[0]}
                className={INPUT_CLASS}
              >
                {ARTICLE_CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="art-reg" className="block text-xs font-semibold text-ink-900">
                Yönetmelik / Standart Referansı *
              </label>
              <input
                id="art-reg"
                name="regulationRef"
                type="text"
                required
                defaultValue={article?.regulationRef ?? ""}
                placeholder="Örn. 2872 Sayılı Çevre Kanunu"
                className={INPUT_CLASS}
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="art-date" className="block text-xs font-semibold text-ink-900">
                Yayın Tarihi *
              </label>
              <input
                id="art-date"
                name="publishedAt"
                type="text"
                required
                defaultValue={
                  article?.publishedAt ??
                  new Date().toLocaleDateString("tr-TR", {
                    day: "2-digit",
                    month: "long",
                    year: "numeric",
                  })
                }
                placeholder="Örn. 08 Aralık 2026"
                className={INPUT_CLASS}
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="art-readTime" className="block text-xs font-semibold text-ink-900">
                Tahmini Okuma Süresi
              </label>
              <input
                id="art-readTime"
                name="readTime"
                type="text"
                defaultValue={article?.readTime ?? "5 dk okuma"}
                className={INPUT_CLASS}
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="art-published" className="block text-xs font-semibold text-ink-900">
                Yayın Durumu
              </label>
              <select
                id="art-published"
                name="published"
                defaultValue={article?.published === false ? "draft" : "published"}
                className={INPUT_CLASS}
              >
                <option value="published">Yayında (Ziyaretçiler görebilir)</option>
                <option value="draft">Taslak (Yalnızca panelde görünür)</option>
              </select>
            </div>

            <div className="pt-4 border-t border-hairline flex flex-col gap-2.5">
              <Button type="submit" variant="primary" size="md" disabled={isPending} className="w-full">
                <Save className="h-4 w-4 text-gold-300" aria-hidden="true" />
                <span>
                  {isPending
                    ? "Kaydediliyor..."
                    : isEditing
                      ? "Yayını Güncelle"
                      : "Mevzuat Notunu Yayınla"}
                </span>
              </Button>
              <Link
                href={PANEL_PATHS.articles}
                className="inline-flex items-center justify-center gap-1.5 py-2 text-xs font-medium text-ink-700 hover:text-forest-900"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Mevzuat Listesine Dön</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}

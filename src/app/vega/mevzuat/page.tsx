import Link from "next/link";
import { ExternalLink, Pencil, Plus } from "lucide-react";
import { PANEL_PATHS } from "@/lib/auth/paths";
import { requireAdminSession } from "@/lib/auth/session";
import { dynamicContentRepository } from "@/lib/repositories/content-repository";
import { deleteArticleAction } from "@/lib/actions/panel-actions";
import { Container } from "@/components/ui/Container";
import { ActionLink } from "@/components/ui/Button";
import { Tag } from "@/components/ui/Tag";
import { DeleteConfirmButton } from "@/components/admin/DeleteConfirmButton";

export const dynamic = "force-dynamic";

export default async function AdminArticlesPage() {
  await requireAdminSession();
  const articles = await dynamicContentRepository.getArticles({ includeDrafts: true });

  return (
    <section className="py-12 md:py-16">
      <Container className="space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-hairline pb-6">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-leaf-600">
              Mevzuat ve Yayınlar Yönetimi
            </p>
            <h1 className="font-editorial text-3xl text-forest-900">
              Yayınlanan Mevzuat Notları ({articles.length})
            </h1>
          </div>

          <ActionLink href={PANEL_PATHS.newArticle} variant="primary" size="sm">
            <Plus className="h-4 w-4 text-gold-300" aria-hidden="true" />
            <span>Yeni Mevzuat Notu Ekle</span>
          </ActionLink>
        </div>

        <div className="bg-paper border border-hairline rounded-xs divide-y divide-hairline">
          {articles.length === 0 ? (
            <div className="p-10 text-center text-sm text-ink-500">
              Henüz kayıtlı mevzuat yayını bulunmuyor.
            </div>
          ) : (
            articles.map((article) => {
              const handleDelete = deleteArticleAction.bind(null, article.slug);
              return (
                <div
                  key={article.slug}
                  className="p-5 sm:p-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between"
                >
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <Tag tone={article.published === false ? "neutral" : "leaf"}>
                        {article.published === false ? "Taslak" : "Yayında"}
                      </Tag>
                      <Tag tone="gold">{article.category}</Tag>
                      <span className="text-xs text-ink-500">
                        {article.publishedAt} · {article.regulationRef}
                      </span>
                    </div>
                    <h2 className="text-base font-semibold text-forest-900 leading-snug">
                      {article.title}
                    </h2>
                    <p className="text-xs text-ink-500 line-clamp-1">{article.excerpt}</p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <Link
                      href={`/mevzuat/${article.slug}`}
                      target="_blank"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-ink-700 border border-hairline bg-paper hover:border-forest-900 transition-colors rounded-xs"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Gör</span>
                    </Link>
                    <Link
                      href={PANEL_PATHS.editArticle(article.slug)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-forest-900 border border-hairline bg-paper hover:border-forest-900 transition-colors rounded-xs"
                    >
                      <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Düzenle</span>
                    </Link>
                    <DeleteConfirmButton itemLabel={article.title} onConfirm={handleDelete} />
                  </div>
                </div>
              );
            })
          )}
        </div>
      </Container>
    </section>
  );
}

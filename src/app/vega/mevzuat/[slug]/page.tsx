import { notFound } from "next/navigation";
import { requireAdminSession } from "@/lib/auth/session";
import { dynamicContentRepository } from "@/lib/repositories/content-repository";
import { Container } from "@/components/ui/Container";
import { ArticleEditorForm } from "@/components/admin/ArticleEditorForm";

export const dynamic = "force-dynamic";

interface EditArticlePageProps {
  readonly params: Promise<{ slug: string }>;
}

export default async function EditArticlePage({ params }: EditArticlePageProps) {
  await requireAdminSession();
  const { slug } = await params;

  const article = await dynamicContentRepository.getArticleBySlug(slug, {
    includeDrafts: true,
  });
  if (!article) notFound();

  return (
    <section className="py-12 md:py-16">
      <Container className="space-y-8">
        <div className="border-b border-hairline pb-5 space-y-1">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-leaf-600">
            Mevzuat Notu Düzenle
          </p>
          <h1 className="font-editorial text-3xl text-forest-900">{article.title}</h1>
        </div>

        <ArticleEditorForm article={article} />
      </Container>
    </section>
  );
}

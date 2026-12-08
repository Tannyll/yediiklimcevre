import { requireAdminSession } from "@/lib/auth/session";
import { Container } from "@/components/ui/Container";
import { ArticleEditorForm } from "@/components/admin/ArticleEditorForm";

export const dynamic = "force-dynamic";

export default async function NewArticlePage() {
  await requireAdminSession();

  return (
    <section className="py-12 md:py-16">
      <Container className="space-y-8">
        <div className="border-b border-hairline pb-5 space-y-1">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-leaf-600">
            Mevzuat &amp; Yayınlar
          </p>
          <h1 className="font-editorial text-3xl text-forest-900">
            Yeni Mevzuat Notu Ekle
          </h1>
        </div>

        <ArticleEditorForm />
      </Container>
    </section>
  );
}

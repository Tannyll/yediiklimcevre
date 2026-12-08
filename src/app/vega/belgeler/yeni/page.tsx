import { requireAdminSession } from "@/lib/auth/session";
import { Container } from "@/components/ui/Container";
import { CertificationEditorForm } from "@/components/admin/CertificationEditorForm";

export const dynamic = "force-dynamic";

export default async function NewCertificationPage() {
  await requireAdminSession();

  return (
    <section className="py-12 md:py-16">
      <Container className="space-y-8">
        <div className="border-b border-hairline pb-5 space-y-1">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-leaf-600">
            Yetki Belgeleri
          </p>
          <h1 className="font-editorial text-3xl text-forest-900">Yeni Yetki Belgesi Ekle</h1>
        </div>

        <CertificationEditorForm />
      </Container>
    </section>
  );
}

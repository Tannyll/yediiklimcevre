import { requireAdminSession } from "@/lib/auth/session";
import { contentRepository } from "@/lib/repositories/content-repository";
import { Container } from "@/components/ui/Container";
import { ProjectEditorForm } from "@/components/admin/ProjectEditorForm";

export const dynamic = "force-dynamic";

export default async function NewProjectPage() {
  await requireAdminSession();
  const services = contentRepository.getServices();

  return (
    <section className="py-12 md:py-16">
      <Container className="space-y-8">
        <div className="border-b border-hairline pb-5 space-y-1">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-leaf-600">
            Projeler
          </p>
          <h1 className="font-editorial text-3xl text-forest-900">Yeni Proje Ekle</h1>
        </div>

        <ProjectEditorForm services={services} />
      </Container>
    </section>
  );
}
